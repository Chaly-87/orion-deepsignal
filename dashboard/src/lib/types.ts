export type Decision = 'INVESTIGATE' | 'WATCH' | 'AVOID' | 'INSUFFICIENT_EVIDENCE'

export interface GateRule { rule: string; status: string; points: number; maxPoints: number; reason: string; evidence: string }

export interface Pool {
  id: string
  pair: string
  token: string
  dex: string
  priceUsd: number
  liquidityUsd: number
  volume1hUsd: number
  volume24hUsd: number
  change1hPct: number
  change24hPct: number
  txns1h: number
  holders?: number | null
  top10Pct?: number | null
  spark: number[]
  decision: Decision
  riskScore: number
  anomaly?: string | null
  source: 'coingecko-mcp' | 'fixture'
  confidence?: number // 0..1 Confidence Engine
  evidenceCompleteness?: number
  fingerprint?: Record<string, number | null>
  fingerprintSignature?: string
  fingerprintDims?: Array<{ key: string; label: string; risk: number | null; rawValue: number | null; rawUnit: string; available: boolean; note: string }>
  confidenceBand?: string
  confidenceCaveat?: string // ressalva explícita do Confidence Engine (026 P5)
  confidenceCapped?: boolean
  relevantGaps?: string[]
  confidenceFactors?: Array<{ factor: string; points: number; maxPoints: number; note: string }>
  conclusionsRefused?: boolean
  briefId?: string
  ledgerRefs?: string[]
  rules?: GateRule[]
  insufficient?: string[]
}

export interface EvidenceEntry {
  id: string
  label: string
  endpoint: string
  timestamp: string
  sha256: string
  methodology: string
  verified: boolean
  transport?: string
  cycleId?: string
  payloadBytes?: number
  payload?: unknown
  payloadPreview?: string
}

export interface DecisionRecord {
  id: string
  time: string
  pair: string
  decision: Decision
  reason: string
  evidenceId: string
  confidence: 'high' | 'medium' | 'low' | 'refused'
}

export interface Brief {
  id: string
  pair: string
  decision: Decision
  hypothesis: string
  evidenceFor: string[]
  evidenceAgainst: string[]
  insufficient: string[]
  verdict: string
  evidenceId: string
  confidence?: number
}

export interface AlertItem {
  id: string
  time: string
  level: 'info' | 'watch' | 'risk'
  text: string
}

export interface PaperRecord {
  id: string; cycleId: string; timestampUtc: string; poolName: string; decision: string
  entryPriceUsd: number | null; riskScore: number; confidenceScore: number; hypotheticalNotionalUsd: number
  status: string; evaluation: { grossReturnPct: number | null; netReturnPct: number | null; outcome: string; note: string; [key: string]: unknown } | null
  [key: string]: unknown
}

export interface ActivityRecord {
  id: string; timestampUtc: string; cycleId: string; phase: string; action: string; detail: string; status: string; durationMs: number | null; refs: string[]
}

export interface DeepSignalData {
  mode: 'live' | 'fallback'
  generatedAt: string
  cycle: number
  cycleId?: string
  poolsScanned?: number
  pools: Pool[]
  evidence: EvidenceEntry[]
  decisions: DecisionRecord[]
  briefs: Brief[]
  alerts: AlertItem[]
  paperRecords?: PaperRecord[]
  paperSummary?: { totalDecisions: number; open: number; evaluated: number; investigateAvgNetReturnPct: number | null; avoidAccuracyPct: number | null; watchMissedGainPct: number | null; methodology: string; [key: string]: unknown } | null
  activity?: ActivityRecord[]
}

export const volLiq = (p: Pool) => (p.liquidityUsd > 0 ? p.volume1hUsd / p.liquidityUsd : 0)

export const fmtUsd = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)}M` : n >= 1_000 ? `$${(n / 1_000).toFixed(1)}k` : `$${n.toFixed(2)}`

export const fmtPrice = (n: number) => (n < 0.01 ? `$${n.toFixed(6)}` : n < 1 ? `$${n.toFixed(4)}` : `$${n.toFixed(2)}`)

export const decisionMeta: Record<Decision, { label: string; color: string; bg: string }> = {
  INVESTIGATE: { label: 'INVESTIGATE', color: '#2dd4bf', bg: 'rgba(45,212,191,.14)' },
  WATCH: { label: 'WATCH', color: '#fbbf24', bg: 'rgba(251,191,36,.14)' },
  AVOID: { label: 'AVOID', color: '#fb7185', bg: 'rgba(251,113,133,.14)' },
  INSUFFICIENT_EVIDENCE: { label: 'INSUFFICIENT EVIDENCE', color: '#94a3b8', bg: 'rgba(148,163,184,.16)' },
}

/** Confidence Engine: completude de evidência penalizada por lacunas declaradas. */
const STANDING_LIMITATION_RE = [/OHLCV candles/i, /news\/social/i, /CAVEAT/i]

/** Lacunas relevantes (bloqueiam a banda "alta"); exclui limitações permanentes declaradas. */
export function relevantGapsOf(p: Pool): string[] {
  if (p.relevantGaps) return p.relevantGaps
  return (p.insufficient ?? []).filter((s) => !STANDING_LIMITATION_RE.some((re) => re.test(s)))
}

/**
 * Directiva 026 P5 — caps por completude também no cliente (defesa em
 * profundidade sobre snapshots antigos): qualquer lacuna declarada limita a
 * 89% (nunca confiança absoluta); qualquer lacuna relevante limita a 74%
 * (banda nunca "alta"); 3+ lacunas relevantes limitam a 59%.
 */
export function confidenceOf(p: Pool): number {
  let c = typeof p.confidence === 'number'
    ? p.confidence
    : Math.max(0.05, Math.min(1, (p.evidenceCompleteness ?? 0.6) - 0.08 * (p.insufficient?.length ?? 0)))
  const gaps = p.insufficient?.length ?? 0
  const rel = relevantGapsOf(p).length
  if (gaps > 0 || p.confidenceCaveat) c = Math.min(c, 0.89)
  if (rel > 0) c = Math.min(c, 0.74)
  if (rel >= 3) c = Math.min(c, 0.59)
  return Math.max(0.05, Math.min(1, c))
}

export function confidenceBadge(c: number, caveated = false): { label: string; color: string; bg: string } {
  if (c >= 0.75) return { label: caveated ? `Confiança alta (com ressalvas) · ${Math.round(c * 100)}%` : `Confiança alta · ${Math.round(c * 100)}%`, color: '#2dd4bf', bg: 'rgba(45,212,191,.14)' }
  if (c >= 0.5) return { label: `Confiança média · ${Math.round(c * 100)}%`, color: '#fbbf24', bg: 'rgba(251,191,36,.14)' }
  if (c >= 0.35) return { label: `Confiança baixa · ${Math.round(c * 100)}%`, color: '#fb923c', bg: 'rgba(251,146,60,.14)' }
  return { label: `Recusado · ${Math.round(c * 100)}%`, color: '#94a3b8', bg: 'rgba(148,163,184,.16)' }
}

/** Badge com ressalva automática quando o pool tem lacunas declaradas. */
export function confidenceBadgeFor(p: Pool): { label: string; color: string; bg: string } {
  return confidenceBadge(confidenceOf(p), (p.insufficient?.length ?? 0) > 0 || !!p.confidenceCaveat)
}

/** Canonical JSON idêntico ao backend (chaves ordenadas) para verificação SHA-256 no browser. */
export function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== 'object') return JSON.stringify(value) ?? 'null'
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`
  const obj = value as Record<string, unknown>
  const keys = Object.keys(obj).sort()
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(obj[k])}`).join(',')}}`
}

export async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('')
}
