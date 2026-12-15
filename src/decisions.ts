import { volumeLiquidityRatio } from "./anomaly.js";
import { buildFingerprint } from "./fingerprint.js";
import { assessConfidence } from "./confidence.js";
import type { Brief, DecisionAction, PoolSnapshot, RiskAssessment, TokenInfo } from "./types.js";

export const DISCLAIMER =
  "Paper-only research output. Not investment advice. No funds are moved, no transactions are signed. Risk scores are DeepSignal's own deterministic methodology; underlying market data: CoinGecko onchain (Solana).";

/**
 * Paper-only decision engine.
 * - AVOID: risk >= 60, or any FAIL on authorities, or critical band.
 * - INVESTIGATE: meaningful signal (anomaly or movement) with risk < 60 and
 *   enough evidence to form a testable hypothesis.
 * - WATCH: everything else, including insufficient-evidence cases — the
 *   engine refuses a stronger conclusion when data is missing.
 */
export function decide(pool: PoolSnapshot, risk: RiskAssessment, info: TokenInfo | null): {
  decision: DecisionAction;
  hypotheses: string[];
  supportingEvidence: string[];
  insufficientEvidence: string[];
} {
  const hypotheses: string[] = [];
  const supporting: string[] = [];
  const insufficient: string[] = [];

  for (const r of risk.rules) {
    if (r.status === "UNKNOWN") insufficient.push(`${r.rule}: ${r.reason}`);
    else supporting.push(`${r.rule} [${r.status}]: ${r.reason} (${r.evidence})`);
  }
  if (!info || !info.rawAvailable) {
    insufficient.push("Token info (authorities, GT Score, holders) was not retrieved this cycle — authority and concentration risk remain unverified.");
  } else {
    if (!info.authorityKnown) insufficient.push("Mint/freeze authority fields were absent from token info — cannot confirm revocation.");
    if (info.topHoldersPct === null) insufficient.push("Holder concentration (top holders %) unavailable at keyless tier — Analyst data required.");
    if (info.holdersCount === null) insufficient.push("Holder count unavailable this cycle.");
  }
  insufficient.push("No OHLCV/trade-level verification this cycle; intraday patterns (e.g. wash-trading fingerprints) cannot be confirmed or excluded from pool aggregates alone.");
  insufficient.push("No news/social cross-check this cycle; a legitimate catalyst for volume/price moves cannot be confirmed or excluded.");

  const ratio = volumeLiquidityRatio(pool);
  if (ratio !== null && ratio >= 1) {
    hypotheses.push(`H1: Elevated churn (volume/reserve ${ratio.toFixed(2)}) may reflect (a) a genuine catalyst, (b) incentive-driven flow, or (c) wash-like churn in a thin book. Discriminator: persistence across 6h/24h windows plus unique-trader growth vs trade-count growth.`);
  }
  const move = pool.priceChangePct.h1;
  if (move !== null && Math.abs(move) >= 20) {
    hypotheses.push(`H2: The ${move.toFixed(1)}% 1h move may be (a) repricing on real demand, or (b) thin-book amplification. Discriminator: whether reserve grows with the move and whether sell pressure normalises next cycle.`);
  }
  if (pool.reserveUsd !== null && pool.reserveUsd < 10_000) {
    hypotheses.push("H3: Thin reserve means quoted price is fragile; any paper position sizing must assume severe slippage. Discriminator: reserve trend over subsequent cycles.");
  }
  if (hypotheses.length === 0) {
    hypotheses.push("H0: No strong signal this cycle; pool behaviour is within normal bounds on measured metrics. Re-test next cycle.");
  }

  const authorityFail = risk.rules.some((r) => r.rule === "token_authorities" && r.status === "FAIL");
  const hasSignal = risk.anomalies.length > 0 || (move !== null && Math.abs(move) >= 10) || (ratio !== null && ratio >= 0.5);

  let decision: DecisionAction;
  if (risk.riskScore >= 60 || authorityFail) decision = "AVOID";
  else if (hasSignal && risk.evidenceCompleteness >= 0.5) decision = "INVESTIGATE";
  else decision = "WATCH";

  if (decision === "INVESTIGATE" && risk.evidenceCompleteness < 0.5) decision = "WATCH";
  return { decision, hypotheses, supportingEvidence: supporting, insufficientEvidence: insufficient };
}

export function buildBrief(args: {
  cycleId: string;
  pool: PoolSnapshot;
  info: TokenInfo | null;
  risk: RiskAssessment;
  ledgerRefs: string[];
}): Brief {
  const d = decide(args.pool, args.risk, args.info);
  const fingerprint = buildFingerprint(args.pool, args.info);
  const confidence = assessConfidence(args.pool, args.info, args.risk, args.ledgerRefs.length);
  // Confidence Engine refusal overrides: no INVESTIGATE on refused evidence.
  const decision: DecisionAction = confidence.conclusionsRefused && d.decision === "INVESTIGATE" ? "WATCH" : d.decision;
  // Directiva 026 P5: the explicit confidence caveat travels with every
  // brief conclusion — a "high" band is never presented without its ressalva.
  const insufficient = confidence.conclusionsRefused
    ? [`CONFIDENCE REFUSED (${confidence.score}/100): conclusions refused — treat as insufficient evidence.`, ...(confidence.caveat ? [confidence.caveat] : []), ...d.insufficientEvidence, ...confidence.missingData]
    : [...(confidence.caveat ? [confidence.caveat] : []), ...d.insufficientEvidence, ...confidence.missingData.filter((m) => !d.insufficientEvidence.includes(m))];
  return {
    id: `brief_${args.cycleId}_${args.pool.poolAddress.slice(0, 8)}`,
    cycleId: args.cycleId,
    timestampUtc: new Date().toISOString(),
    pool: args.pool,
    tokenInfo: args.info,
    risk: args.risk,
    fingerprint,
    confidence,
    investigation: null,
    paperDecisionId: null,
    decision,
    hypotheses: d.hypotheses,
    supportingEvidence: d.supportingEvidence,
    insufficientEvidence: insufficient,
    ledgerRefs: args.ledgerRefs,
    disclaimer: DISCLAIMER,
  };
}
