import type { Brief, Investigation, InvestigationHypothesis, PoolSnapshot } from "./types.js";

/** Trigger: any high-severity anomaly, or elevated risk with a warn anomaly. */
export function investigationTrigger(brief: Brief): string | null {
  const high = brief.risk.anomalies.filter((a) => a.severity === "high");
  if (high.length) return `high-severity anomaly: ${high.map((a) => a.kind).join(", ")}`;
  const warn = brief.risk.anomalies.filter((a) => a.severity === "warn");
  if (warn.length && brief.risk.riskScore >= 40) return `elevated risk (${brief.risk.riskScore}) with anomalies: ${warn.map((a) => a.kind).join(", ")}`;
  if (brief.decision === "AVOID") return "Risk Gate decision AVOID requires documented investigation";
  return null;
}

function verdict(supporting: string[], contradicting: string[]): InvestigationHypothesis["verdict"] {
  if (supporting.length && !contradicting.length) return "supported";
  if (contradicting.length && !supporting.length) return "contradicted";
  return "unresolved";
}

/**
 * Autonomous investigation: an anomaly triggers crossed hypothesis testing
 * over the evidence already in the ledger — volume acceleration across
 * windows, trader breadth vs trade count, price/volume divergence,
 * buyer/seller balance, and cross-pool price consistency for the same
 * token on other DEXes. Hypotheses end supported / contradicted /
 * unresolved; unresolved is a legitimate, explicit outcome.
 */
export function investigate(brief: Brief, allPools: PoolSnapshot[]): Investigation {
  const pool = brief.pool;
  const findings: string[] = [];
  const crossChecks: string[] = [];
  const hypotheses: InvestigationHypothesis[] = [];

  // --- Volume acceleration across windows
  const v = pool.volumeUsd;
  const hourlyFromH6 = v.h6 !== null ? v.h6 / 6 : null;
  const accel = v.h1 !== null && hourlyFromH6 !== null && hourlyFromH6 > 0 ? v.h1 / hourlyFromH6 : null;
  const m5Pace = v.m5 !== null && v.h1 !== null && v.h1 > 0 ? (v.m5 * 12) / v.h1 : null;
  if (accel !== null) {
    findings.push(`Volume acceleration: last 1h volume is ${accel.toFixed(2)}x the average hourly pace of the last 6h.`);
    crossChecks.push(`h1=${v.h1} vs h6/6=${hourlyFromH6!.toFixed(0)}`);
  }
  if (m5Pace !== null) {
    findings.push(`Immediate pace: 5m volume annualised to 1h is ${m5Pace.toFixed(2)}x the last hour (${m5Pace > 1.2 ? "accelerating" : m5Pace < 0.6 ? "cooling" : "steady"}).`);
  }

  // --- Trader breadth vs trade count (wash-pattern discriminator)
  const tx = pool.transactionsH1;
  const totalTx = tx.buys !== null && tx.sells !== null ? tx.buys + tx.sells : null;
  const breadth = totalTx !== null && tx.uniqueTraders !== null && totalTx > 0 ? tx.uniqueTraders / totalTx : null;
  if (breadth !== null) {
    findings.push(`Trader breadth: ${tx.uniqueTraders} unique traders across ${totalTx} trades (ratio ${breadth.toFixed(2)}).`);
    crossChecks.push(breadth < 0.15
      ? "Low breadth: many trades from few wallets — consistent with churn/wash-like patterns (not proof)."
      : breadth > 0.4
        ? "Broad participation: many distinct wallets — less consistent with single-actor churn."
        : "Moderate breadth: inconclusive on actor concentration.");
  } else {
    crossChecks.push("Trader breadth unavailable (unique trader count missing).");
  }

  // --- Price/volume divergence
  const move = pool.priceChangePct.h1;
  if (move !== null && accel !== null) {
    if (move < -10 && accel > 1.5) findings.push("Divergence: price falling while volume accelerates — distribution signature.");
    else if (move > 10 && accel > 1.5) findings.push("Confirmation: price rising with accelerating volume — momentum signature (still fragile if reserve is thin).");
    else if (Math.abs(move) < 3 && accel > 2) findings.push("Absorption/churn: heavy volume with little price progress — two-sided churn or large holder absorbing flow.");
    else findings.push(`Price/volume relation unremarkable this window (move ${move.toFixed(1)}%, accel ${accel.toFixed(2)}x).`);
  }

  // --- Cross-pool consistency: same base token on other pools/DEXes
  const siblings = pool.baseTokenAddress
    ? allPools.filter((p) => p.baseTokenAddress === pool.baseTokenAddress && p.poolAddress !== pool.poolAddress)
    : [];
  if (siblings.length && pool.baseTokenPriceUsd !== null) {
    for (const s of siblings) {
      if (s.baseTokenPriceUsd !== null && s.baseTokenPriceUsd > 0) {
        const div = Math.abs(pool.baseTokenPriceUsd - s.baseTokenPriceUsd) / s.baseTokenPriceUsd * 100;
        crossChecks.push(`Cross-pool price check vs ${s.name} (${s.dex ?? "dex?"}): divergence ${div.toFixed(2)}%.`);
        if (div > 3) findings.push(`Inconsistency: price diverges ${div.toFixed(1)}% from sibling pool ${s.name} — arbitrage gap or stale/thin pricing on one venue.`);
      }
    }
  } else {
    crossChecks.push("No sibling pool for the same base token in this scan — cross-venue price consistency unverified.");
  }

  // --- Hypotheses
  const churnHyp: InvestigationHypothesis = {
    statement: "H-churn: elevated volume/liquidity is churn or wash-like activity rather than broad organic demand.",
    supporting: [], contradicting: [],
    discriminator: "Trader breadth + persistence of acceleration next cycle + trade-level wallet analysis (Analyst).",
    verdict: "unresolved",
  };
  if (breadth !== null && breadth < 0.15) churnHyp.supporting.push(`Trader breadth ${breadth.toFixed(2)} — few wallets generate most trades.`);
  if (breadth !== null && breadth > 0.4) churnHyp.contradicting.push(`Trader breadth ${breadth.toFixed(2)} — participation is broad.`);
  if (m5Pace !== null && m5Pace < 0.6) churnHyp.contradicting.push("5m pace is cooling — burst is fading, less consistent with sustained manufactured volume.");
  if (accel !== null && accel > 2) churnHyp.supporting.push(`Volume acceleration ${accel.toFixed(2)}x vs 6h pace.`);
  churnHyp.verdict = verdict(churnHyp.supporting, churnHyp.contradicting);
  hypotheses.push(churnHyp);

  const catalystHyp: InvestigationHypothesis = {
    statement: "H-catalyst: volume/price action reflects a genuine external catalyst (listing, news, incentives).",
    supporting: [], contradicting: [],
    discriminator: "News/social cross-check + holder-count growth + reserve growth alongside price.",
    verdict: "unresolved",
  };
  if (move !== null && move > 10 && accel !== null && accel > 1.5) catalystHyp.supporting.push("Price and volume rising together.");
  if (brief.tokenInfo?.holdersCount !== null && brief.tokenInfo?.holdersCount !== undefined && brief.tokenInfo.holdersCount > 1000) catalystHyp.supporting.push(`Holder base is ${brief.tokenInfo.holdersCount} wallets.`);
  if (move !== null && move < -10) catalystHyp.contradicting.push(`Price fell ${move.toFixed(1)}% in 1h — inconsistent with a positive catalyst story.`);
  catalystHyp.verdict = verdict(catalystHyp.supporting, catalystHyp.contradicting);
  hypotheses.push(catalystHyp);

  const fragilityHyp: InvestigationHypothesis = {
    statement: "H-fragility: quoted price is fragile because reserve is thin relative to flow; paper sizing must assume severe slippage.",
    supporting: [], contradicting: [],
    discriminator: "Reserve trend over next cycles; simulated slippage on $100 notional (Paper Lab).",
    verdict: "unresolved",
  };
  if (pool.reserveUsd !== null && pool.reserveUsd < 50_000) fragilityHyp.supporting.push(`Reserve $${pool.reserveUsd.toFixed(0)} < $50k.`);
  if (pool.reserveUsd !== null && pool.reserveUsd >= 250_000) fragilityHyp.contradicting.push(`Reserve $${pool.reserveUsd.toFixed(0)} >= $250k — depth is adequate for small paper notionals.`);
  fragilityHyp.verdict = verdict(fragilityHyp.supporting, fragilityHyp.contradicting);
  hypotheses.push(fragilityHyp);

  const nextActions = [
    "Next cycle: re-measure acceleration and breadth persistence (single-cycle signals are weak).",
    "Fetch OHLCV (5m) for this pool to test intraday pattern vs aggregates.",
    "Analyst tier when available: top traders/holders to test actor concentration directly.",
    "Cross-check news/social for a catalyst before upgrading any hypothesis.",
  ];

  const status: Investigation["status"] = breadth === null && accel === null ? "insufficient_data" : "completed";
  return {
    id: `inv_${brief.cycleId}_${pool.poolAddress.slice(0, 8)}`,
    cycleId: brief.cycleId,
    timestampUtc: new Date().toISOString(),
    poolAddress: pool.poolAddress,
    poolName: pool.name,
    trigger: investigationTrigger(brief) ?? "manual",
    status,
    findings,
    crossChecks,
    hypotheses,
    nextActions,
    ledgerRefs: brief.ledgerRefs,
  };
}
