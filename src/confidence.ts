import type { ConfidenceAssessment, PoolSnapshot, RiskAssessment, TokenInfo } from "./types.js";

/**
 * Confidence Engine: how much the agent is entitled to trust its own
 * analysis of this pool, 0–100. Built from evidence completeness, token
 * enrichment, ledger backing and cross-window consistency.
 *
 * Directiva 026 P5 — anti-absolute-confidence caps:
 *  - A score of 100 is impossible while ANY declared gap/limitation exists
 *    (standing limitations cap at 89).
 *  - Any RELEVANT data gap (missing core field, unverified authority,
 *    unavailable holder concentration, incomplete gate evidence, missing
 *    multi-window history, …) caps the score at 74, so the band can never
 *    be "high" on incomplete evidence.
 *  - "high" is only reachable with zero relevant gaps AND always carries
 *    an explicit caveat naming the standing limitations.
 *  - Below 25 (or <30% gate evidence) conclusions are REFUSED.
 */
export const STANDING_LIMITATIONS = [
  "OHLCV candles and trade-level data not fetched this cycle (wash-pattern verification pending)",
  "news/social catalyst cross-check not performed this cycle",
] as const;

export function assessConfidence(
  pool: PoolSnapshot,
  info: TokenInfo | null,
  risk: RiskAssessment,
  ledgerRefCount: number,
): ConfidenceAssessment {
  const factors: ConfidenceAssessment["factors"] = [];
  const missing: string[] = [];
  const relevantGaps: string[] = [];
  const gap = (msg: string) => { missing.push(msg); relevantGaps.push(msg); };
  const add = (factor: string, points: number, maxPoints: number, note: string) =>
    factors.push({ factor, points: Math.round(points * 10) / 10, maxPoints, note });

  add("gate_evidence_completeness", risk.evidenceCompleteness * 35, 35,
    `${Math.round(risk.evidenceCompleteness * 100)}% of Risk Gate rules have direct evidence.`);
  if (risk.evidenceCompleteness < 1) {
    gap(`Risk Gate evidence incomplete: ${Math.round(risk.evidenceCompleteness * 100)}% of rules evidenced`);
  }

  const coreFields: Array<[string, unknown]> = [
    ["reserve_in_usd", pool.reserveUsd],
    ["volume_h1", pool.volumeUsd.h1],
    ["volume_h24", pool.volumeUsd.h24],
    ["price_change_h1", pool.priceChangePct.h1],
    ["pool_created_at", pool.poolCreatedAt],
    ["transactions_h1", pool.transactionsH1.buys],
    ["fdv_usd", pool.fdvUsd],
    ["base_token_price_usd", pool.baseTokenPriceUsd],
  ];
  const present = coreFields.filter(([, v]) => v !== null && v !== undefined).length;
  for (const [name, v] of coreFields) if (v === null || v === undefined) gap(`pool field missing: ${name}`);
  add("core_pool_fields", (present / coreFields.length) * 20, 20, `${present}/${coreFields.length} core pool fields present.`);

  let enrich = 0;
  if (info?.rawAvailable) {
    enrich += 6;
    if (info.authorityKnown) enrich += 5; else gap("mint/freeze authority status unverified");
    if (info.gtScore !== null) enrich += 4; else gap("GT Score unavailable");
    if (info.topHoldersPct !== null) enrich += 5; else gap("top-10 holder concentration unavailable");
    if (info.holdersCount === null) gap("holder count unavailable");
  } else {
    gap("token info not retrieved (authorities, GT Score, holders unverified)");
  }
  add("token_enrichment", enrich, 20, info?.rawAvailable ? "Token info retrieved; sub-fields scored individually." : "No token info this cycle.");

  add("ledger_backing", Math.min(10, ledgerRefCount * 2.5), 10,
    `${ledgerRefCount} hashed ledger snapshots back this analysis.`);
  if (ledgerRefCount === 0) gap("no hashed ledger snapshot backs this analysis");

  // Cross-window consistency: do h1/h6/h24 price directions agree?
  const dirs = [pool.priceChangePct.h1, pool.priceChangePct.h6, pool.priceChangePct.h24]
    .filter((v): v is number => v !== null)
    .map((v) => Math.sign(v));
  let consistency = 0;
  if (dirs.length >= 2) {
    const agree = dirs.filter((d) => d === dirs[0]).length / dirs.length;
    consistency = agree * 10;
  } else {
    gap("multi-window price history insufficient for consistency check");
  }
  const txBreadth = pool.transactionsH1.uniqueTraders !== null && pool.transactionsH1.buys !== null ? 5 : 0;
  if (txBreadth === 0) gap("unique-trader breadth unavailable");
  add("cross_window_consistency", consistency + txBreadth, 15,
    dirs.length >= 2 ? `Price direction agreement across windows: ${Math.round((consistency / 10) * 100)}%.` : "Fewer than 2 price windows available.");

  for (const s of STANDING_LIMITATIONS) missing.push(s);

  const rawScore = Math.round(factors.reduce((s, f) => s + f.points, 0));

  // --- Completeness caps (Directiva 026 P5) ---
  let cap = 100;
  const capReasons: string[] = [];
  const applyCap = (value: number, reason: string) => {
    if (value < cap) { cap = value; capReasons.push(reason); }
  };
  if (missing.length > 0) applyCap(89, "declared gaps/limitations exist — absolute confidence (100) is never claimed");
  if (relevantGaps.length > 0) applyCap(74, `${relevantGaps.length} relevant data gap(s) — band cannot be high on incomplete evidence`);
  if (relevantGaps.length >= 3) applyCap(59, "3+ relevant data gaps");
  if (!info?.rawAvailable) applyCap(64, "token enrichment absent");
  if (present < coreFields.length) applyCap(69, "core pool fields missing");
  if (risk.evidenceCompleteness < 0.8) applyCap(59, "gate evidence completeness below 80%");
  if (risk.evidenceCompleteness < 0.5) applyCap(39, "gate evidence completeness below 50%");
  if (ledgerRefCount === 0) applyCap(69, "no ledger backing");

  const score = Math.min(rawScore, cap);
  const capped = score < rawScore;
  const refused = score < 25 || risk.evidenceCompleteness < 0.3;
  const band: ConfidenceAssessment["band"] = refused
    ? "refused"
    : score >= 75 && relevantGaps.length === 0
      ? "high"
      : score >= 50
        ? "medium"
        : "low";

  const caveat = missing.length === 0
    ? ""
    : band === "high"
      ? `High confidence WITH EXPLICIT CAVEATS — standing limitations still apply: ${STANDING_LIMITATIONS.join("; ")}. Score capped at ${cap}/100 (raw ${rawScore}); absolute confidence is never claimed.`
      : `Confidence limited by ${relevantGaps.length} relevant gap(s)${relevantGaps.length ? `: ${relevantGaps.join("; ")}` : ""}. Score capped at ${cap}/100 (raw ${rawScore})${capped ? " — cap applied" : ""}. Standing limitations: ${STANDING_LIMITATIONS.join("; ")}.`;

  return {
    score,
    rawScore,
    cap,
    capped,
    capReasons,
    relevantGaps,
    caveat,
    band,
    conclusionsRefused: refused,
    factors,
    missingData: missing,
    methodology: "Confidence = gate completeness (35) + core fields (20) + token enrichment (20) + ledger backing (10) + cross-window consistency (15), then completeness caps: any declared gap ≤89, any relevant gap ≤74 (band never high), 3+ gaps or gate <80% ≤59, gate <50% ≤39. High requires zero relevant gaps and always carries an explicit caveat. Refused below 25 or <30% gate evidence.",
  };
}
