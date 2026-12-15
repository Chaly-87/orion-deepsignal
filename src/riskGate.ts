import { detectAnomalies, poolAgeHours, sellPressure, volumeLiquidityRatio } from "./anomaly.js";
import type { GateRuleResult, PoolSnapshot, RiskAssessment, TokenInfo } from "./types.js";

/**
 * Deterministic Risk Gate v1. Every rule has an explicit threshold and
 * contributes risk points (0 = no risk). Missing evidence yields UNKNOWN
 * with a conservative mid-point contribution — the gate refuses to treat
 * "no data" as "safe". Scores are DeepSignal's own methodology, not
 * CoinGecko's.
 */
export function assessRisk(pool: PoolSnapshot, info: TokenInfo | null, now = new Date()): RiskAssessment {
  const rules: GateRuleResult[] = [];
  const add = (r: GateRuleResult) => rules.push(r);

  // 1. Liquidity depth (max 20)
  if (pool.reserveUsd === null) {
    add({ rule: "liquidity_depth", status: "UNKNOWN", points: 10, maxPoints: 20, reason: "Reserve/liquidity not reported by source.", evidence: "reserve_in_usd missing" });
  } else if (pool.reserveUsd >= 250_000) {
    add({ rule: "liquidity_depth", status: "PASS", points: 0, maxPoints: 20, reason: `Reserve $${pool.reserveUsd.toFixed(0)} >= $250k.`, evidence: `reserve_in_usd=${pool.reserveUsd}` });
  } else if (pool.reserveUsd >= 50_000) {
    add({ rule: "liquidity_depth", status: "WARN", points: 7, maxPoints: 20, reason: `Reserve $${pool.reserveUsd.toFixed(0)} is moderate ($50k–$250k).`, evidence: `reserve_in_usd=${pool.reserveUsd}` });
  } else if (pool.reserveUsd >= 10_000) {
    add({ rule: "liquidity_depth", status: "WARN", points: 13, maxPoints: 20, reason: `Reserve $${pool.reserveUsd.toFixed(0)} is thin ($10k–$50k).`, evidence: `reserve_in_usd=${pool.reserveUsd}` });
  } else {
    add({ rule: "liquidity_depth", status: "FAIL", points: 20, maxPoints: 20, reason: `Reserve $${pool.reserveUsd.toFixed(0)} < $10k — fragile market.`, evidence: `reserve_in_usd=${pool.reserveUsd}` });
  }

  // 2. Volume/liquidity churn (max 15)
  const ratio = volumeLiquidityRatio(pool);
  if (ratio === null) {
    add({ rule: "volume_liquidity_churn", status: "UNKNOWN", points: 7, maxPoints: 15, reason: "Volume or reserve missing; churn cannot be assessed.", evidence: "volume_h1/reserve unavailable" });
  } else if (ratio < 0.5) {
    add({ rule: "volume_liquidity_churn", status: "PASS", points: 0, maxPoints: 15, reason: `1h volume/reserve = ${ratio.toFixed(2)} (< 0.5).`, evidence: `ratio=${ratio.toFixed(3)}` });
  } else if (ratio < 1.5) {
    add({ rule: "volume_liquidity_churn", status: "WARN", points: 6, maxPoints: 15, reason: `1h volume/reserve = ${ratio.toFixed(2)} — elevated churn, investigate cause.`, evidence: `ratio=${ratio.toFixed(3)}` });
  } else if (ratio < 3) {
    add({ rule: "volume_liquidity_churn", status: "WARN", points: 10, maxPoints: 15, reason: `1h volume/reserve = ${ratio.toFixed(2)} — high churn; possible wash-like activity or news spike (not proof of fraud).`, evidence: `ratio=${ratio.toFixed(3)}` });
  } else {
    add({ rule: "volume_liquidity_churn", status: "FAIL", points: 15, maxPoints: 15, reason: `1h volume/reserve = ${ratio.toFixed(2)} (>= 3) — extreme churn relative to depth.`, evidence: `ratio=${ratio.toFixed(3)}` });
  }

  // 3. Price volatility 1h (max 15)
  const move = pool.priceChangePct.h1;
  if (move === null) {
    add({ rule: "price_volatility_h1", status: "UNKNOWN", points: 7, maxPoints: 15, reason: "1h price change not reported.", evidence: "price_change_percentage.h1 missing" });
  } else if (Math.abs(move) < 10) {
    add({ rule: "price_volatility_h1", status: "PASS", points: 0, maxPoints: 15, reason: `|1h move| = ${Math.abs(move).toFixed(1)}% (< 10%).`, evidence: `h1=${move}` });
  } else if (Math.abs(move) < 25) {
    add({ rule: "price_volatility_h1", status: "WARN", points: 7, maxPoints: 15, reason: `1h move ${move.toFixed(1)}% — volatile.`, evidence: `h1=${move}` });
  } else if (Math.abs(move) < 50) {
    add({ rule: "price_volatility_h1", status: "WARN", points: 11, maxPoints: 15, reason: `1h move ${move.toFixed(1)}% — sharp.`, evidence: `h1=${move}` });
  } else {
    add({ rule: "price_volatility_h1", status: "FAIL", points: 15, maxPoints: 15, reason: `1h move ${move.toFixed(1)}% — extreme; thin-book moves are easily manufactured.`, evidence: `h1=${move}` });
  }

  // 4. Pool age (max 15)
  const age = poolAgeHours(pool, now);
  if (age === null) {
    add({ rule: "pool_age", status: "UNKNOWN", points: 7, maxPoints: 15, reason: "Pool creation time not reported.", evidence: "pool_created_at missing" });
  } else if (age >= 24 * 30) {
    add({ rule: "pool_age", status: "PASS", points: 0, maxPoints: 15, reason: `Pool age ${(age / 24).toFixed(0)}d (>= 30d).`, evidence: `created=${pool.poolCreatedAt}` });
  } else if (age >= 24 * 7) {
    add({ rule: "pool_age", status: "WARN", points: 5, maxPoints: 15, reason: `Pool age ${(age / 24).toFixed(1)}d (7–30d) — short track record.`, evidence: `created=${pool.poolCreatedAt}` });
  } else if (age >= 24) {
    add({ rule: "pool_age", status: "WARN", points: 10, maxPoints: 15, reason: `Pool age ${age.toFixed(1)}h (1–7d) — very short track record.`, evidence: `created=${pool.poolCreatedAt}` });
  } else {
    add({ rule: "pool_age", status: "FAIL", points: 15, maxPoints: 15, reason: `Pool age ${age.toFixed(1)}h (< 24h) — no track record; liquidity-pull risk unexcluded.`, evidence: `created=${pool.poolCreatedAt}` });
  }

  // 5. Sell pressure (max 10)
  const sp = sellPressure(pool);
  if (sp === null) {
    add({ rule: "sell_pressure_h1", status: "UNKNOWN", points: 5, maxPoints: 10, reason: "Buy/sell counts not reported.", evidence: "transactions.h1 missing" });
  } else if (sp < 0.55) {
    add({ rule: "sell_pressure_h1", status: "PASS", points: 0, maxPoints: 10, reason: `Sell share ${(sp * 100).toFixed(0)}% (< 55%).`, evidence: `sell_share=${sp.toFixed(3)}` });
  } else if (sp < 0.65) {
    add({ rule: "sell_pressure_h1", status: "WARN", points: 4, maxPoints: 10, reason: `Sell share ${(sp * 100).toFixed(0)}% — mild distribution.`, evidence: `sell_share=${sp.toFixed(3)}` });
  } else if (sp < 0.8) {
    add({ rule: "sell_pressure_h1", status: "WARN", points: 7, maxPoints: 10, reason: `Sell share ${(sp * 100).toFixed(0)}% — distribution pressure.`, evidence: `sell_share=${sp.toFixed(3)}` });
  } else {
    add({ rule: "sell_pressure_h1", status: "FAIL", points: 10, maxPoints: 10, reason: `Sell share ${(sp * 100).toFixed(0)}% — heavy distribution.`, evidence: `sell_share=${sp.toFixed(3)}` });
  }

  // 6. Token authorities (max 15) — requires token info evidence
  if (!info || !info.rawAvailable || !info.authorityKnown) {
    add({ rule: "token_authorities", status: "UNKNOWN", points: 8, maxPoints: 15, reason: "Mint/freeze authority not verified in this cycle (token info unavailable or fields absent).", evidence: info ? `token_info rawAvailable=${info.rawAvailable} authorityKnown=${info.authorityKnown}` : "no token info fetched" });
  } else if (info.mintAuthority || info.freezeAuthority) {
    const which = [info.mintAuthority ? "mint" : null, info.freezeAuthority ? "freeze" : null].filter(Boolean).join("+");
    add({ rule: "token_authorities", status: "FAIL", points: 15, maxPoints: 15, reason: `Active ${which} authority — supply can change / accounts can be frozen by authority holder.`, evidence: `mint=${info.mintAuthority} freeze=${info.freezeAuthority}` });
  } else {
    add({ rule: "token_authorities", status: "PASS", points: 0, maxPoints: 15, reason: "Mint and freeze authorities reported revoked.", evidence: "mint=null freeze=null (fields present)" });
  }

  // 7. GT Score / holder concentration (max 10)
  if (!info || !info.rawAvailable || (info.gtScore === null && info.topHoldersPct === null)) {
    add({ rule: "gt_score_holders", status: "UNKNOWN", points: 5, maxPoints: 10, reason: "GT Score / holder concentration not verified (Analyst-level data may be required).", evidence: info ? `gt=${info.gtScore} topHoldersPct=${info.topHoldersPct}` : "no token info" });
  } else {
    let pts = 0; const notes: string[] = [];
    if (info.gtScore !== null) {
      if (info.gtScore < 40) { pts += 6; notes.push(`GT Score ${info.gtScore} < 40`); }
      else if (info.gtScore < 70) { pts += 3; notes.push(`GT Score ${info.gtScore} moderate`); }
      else notes.push(`GT Score ${info.gtScore} strong`);
    }
    if (info.topHoldersPct !== null) {
      if (info.topHoldersPct >= 50) { pts += 4; notes.push(`top holders ${info.topHoldersPct}% concentrated`); }
      else if (info.topHoldersPct >= 30) { pts += 2; notes.push(`top holders ${info.topHoldersPct}%`); }
    }
    add({ rule: "gt_score_holders", status: pts >= 6 ? "FAIL" : pts > 0 ? "WARN" : "PASS", points: Math.min(10, pts), maxPoints: 10, reason: notes.join("; ") || "No adverse GT/holder signal.", evidence: `gt=${info.gtScore} topHoldersPct=${info.topHoldersPct} holders=${info.holdersCount}` });
  }

  const totalMax = rules.reduce((s, r) => s + r.maxPoints, 0);
  const totalPts = rules.reduce((s, r) => s + r.points, 0);
  const riskScore = Math.round((totalPts / totalMax) * 100);
  const riskBand = riskScore < 20 ? "low" : riskScore < 40 ? "moderate" : riskScore < 60 ? "elevated" : riskScore < 80 ? "high" : "critical";
  const known = rules.filter((r) => r.status !== "UNKNOWN").length;
  return {
    poolAddress: pool.poolAddress,
    riskScore,
    riskBand,
    rules,
    anomalies: detectAnomalies(pool, now),
    evidenceCompleteness: Number((known / rules.length).toFixed(2)),
  };
}
