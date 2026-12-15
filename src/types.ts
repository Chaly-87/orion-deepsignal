export interface PoolSnapshot {
  poolAddress: string;
  name: string;
  baseTokenAddress: string | null;
  quoteTokenAddress: string | null;
  dex: string | null;
  baseTokenPriceUsd: number | null;
  fdvUsd: number | null;
  marketCapUsd: number | null;
  reserveUsd: number | null; // liquidity proxy (reserve_in_usd)
  volumeUsd: { m5: number | null; h1: number | null; h6: number | null; h24: number | null };
  priceChangePct: { m5: number | null; h1: number | null; h6: number | null; h24: number | null };
  transactionsH1: { buys: number | null; sells: number | null; buyers: number | null; sellers: number | null; uniqueTraders: number | null };
  poolCreatedAt: string | null;
  source: "trending" | "top" | "new";
}

export interface TokenInfo {
  address: string;
  name: string | null;
  symbol: string | null;
  gtScore: number | null;
  mintAuthority: string | null; // null = revoked/unknown distinguished by `authorityKnown`
  freezeAuthority: string | null;
  authorityKnown: boolean;
  holdersCount: number | null;
  topHoldersPct: number | null; // concentration of top holders when available
  rawAvailable: boolean;
}

export interface LedgerEntry {
  id: string;
  cycleId: string;
  timestampUtc: string;
  endpoint: string;
  transport: "coingecko-mcp-keyless" | "coingecko-rest" | "geckoterminal-rest-public";
  methodology: string;
  sha256: string;
  payloadBytes: number;
  payload: unknown;
}

export type AnomalyKind =
  | "volume_liquidity_ratio"
  | "price_move"
  | "low_liquidity"
  | "young_pool"
  | "sell_pressure"
  | "fdv_liquidity_gap";

export interface Anomaly {
  kind: AnomalyKind;
  severity: "info" | "warn" | "high";
  metric: string;
  value: number | null;
  threshold: string;
  explanation: string;
}

export type GateStatus = "PASS" | "WARN" | "FAIL" | "UNKNOWN";

export interface GateRuleResult {
  rule: string;
  status: GateStatus;
  points: number; // risk points contributed (0 = no risk)
  maxPoints: number;
  reason: string;
  evidence: string;
}

export interface RiskAssessment {
  poolAddress: string;
  riskScore: number; // 0 (lowest risk) .. 100 (highest risk)
  riskBand: "low" | "moderate" | "elevated" | "high" | "critical";
  rules: GateRuleResult[];
  anomalies: Anomaly[];
  evidenceCompleteness: number; // 0..1 share of rules with known evidence
}

export type DecisionAction = "INVESTIGATE" | "WATCH" | "AVOID";

export interface Brief {
  id: string;
  cycleId: string;
  timestampUtc: string;
  pool: PoolSnapshot;
  tokenInfo: TokenInfo | null;
  risk: RiskAssessment;
  fingerprint: RiskFingerprint;
  confidence: ConfidenceAssessment;
  investigation: Investigation | null;
  paperDecisionId: string | null;
  decision: DecisionAction;
  hypotheses: string[];
  supportingEvidence: string[];
  insufficientEvidence: string[];
  ledgerRefs: string[]; // ledger entry ids backing this brief
  disclaimer: string;
}

// ---- Competitive Advantage layer (Directiva DeepSignal) ----

export interface FingerprintDimension {
  key: "liquidity" | "churn" | "volatility" | "age" | "concentration" | "sellPressure" | "authority" | "fdvGap";
  label: string;
  risk: number | null; // 0..100, null = unavailable
  rawValue: number | null;
  rawUnit: string;
  available: boolean;
  note: string;
}

export interface RiskFingerprint {
  poolAddress: string;
  tokenAddress: string | null;
  dimensions: FingerprintDimension[];
  compositeRisk: number | null; // weighted mean of available dimensions
  availableDimensions: number;
  totalDimensions: number;
  signature: string; // compact e.g. L72-C88-V64-A95-X62-S40-U00-F55 (U=unknown)
  methodology: string;
}

export interface ConfidenceAssessment {
  score: number; // 0..100 after completeness caps
  rawScore: number; // uncapped factor sum
  cap: number; // completeness cap applied (100 = uncapped)
  capped: boolean;
  capReasons: string[];
  relevantGaps: string[]; // data gaps that block the "high" band
  caveat: string; // explicit ressalva; mandatory whenever gaps exist (incl. band high)
  band: "high" | "medium" | "low" | "refused";
  conclusionsRefused: boolean;
  factors: Array<{ factor: string; points: number; maxPoints: number; note: string }>;
  missingData: string[];
  methodology: string;
}

export interface InvestigationHypothesis {
  statement: string;
  supporting: string[];
  contradicting: string[];
  discriminator: string;
  verdict: "supported" | "contradicted" | "unresolved";
}

export interface Investigation {
  id: string;
  cycleId: string;
  timestampUtc: string;
  poolAddress: string;
  poolName: string;
  trigger: string;
  status: "completed" | "insufficient_data";
  findings: string[];
  crossChecks: string[];
  hypotheses: InvestigationHypothesis[];
  nextActions: string[];
  ledgerRefs: string[];
}

export interface PaperEvaluation {
  evaluatedAtUtc: string;
  exitPriceUsd: number | null;
  grossReturnPct: number | null;
  estimatedSwapFeePct: number;
  estimatedSlippagePct: number | null;
  netReturnPct: number | null;
  outcome: "profitable_sim" | "losing_sim" | "avoided_loss" | "missed_gain" | "inconclusive";
  note: string;
}

export interface PaperDecision {
  id: string;
  cycleId: string;
  timestampUtc: string;
  poolAddress: string;
  poolName: string;
  decision: DecisionAction;
  entryPriceUsd: number | null;
  reserveUsd: number | null;
  riskScore: number;
  confidenceScore: number;
  hypotheticalNotionalUsd: number;
  status: "open" | "evaluated";
  evaluation: PaperEvaluation | null;
  disclaimer: string;
}

export interface PaperSummary {
  totalDecisions: number;
  open: number;
  evaluated: number;
  byDecision: Record<DecisionAction, number>;
  investigateAvgNetReturnPct: number | null;
  avoidAccuracyPct: number | null; // share of evaluated AVOID where price fell
  watchMissedGainPct: number | null; // share of evaluated WATCH where price rose >5%
  methodology: string;
}

export interface ActivityEvent {
  id: string;
  timestampUtc: string;
  cycleId: string;
  phase: "discovery" | "evidence" | "enrichment" | "risk" | "investigation" | "paper" | "alerts" | "cycle" | "error";
  action: string;
  detail: string;
  status: "ok" | "warn" | "error";
  durationMs: number | null;
  refs: string[];
}

export interface Alert {
  id: string;
  cycleId: string;
  timestampUtc: string;
  poolAddress: string;
  poolName: string;
  kind: string;
  severity: "info" | "warn" | "high";
  message: string;
  decision: DecisionAction;
  riskScore: number;
}

export interface CycleResult {
  cycleId: string;
  startedAtUtc: string;
  finishedAtUtc: string;
  transport: string;
  poolsScanned: number;
  briefs: Brief[];
  investigations: Investigation[];
  paperDecisions: PaperDecision[];
  paperEvaluations: PaperDecision[];
  paperSummary: PaperSummary;
  activity: ActivityEvent[];
  alerts: Alert[];
  ledgerEntryIds: string[];
  errors: string[];
}
