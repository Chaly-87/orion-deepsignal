import { realSnapshot } from './realSnapshot'
import type { DeepSignalData, Decision, Pool } from './types'

const API = 'http://localhost:8790'

async function getJson(path: string, timeoutMs = 3000): Promise<unknown> {
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const r = await fetch(`${API}${path}`, { signal: ctrl.signal })
    if (!r.ok) throw new Error(String(r.status))
    return await r.json()
  } finally {
    clearTimeout(t)
  }
}

/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any

function sparkFrom(p: Any): number[] {
  const ch = p.priceChangePct ?? {}
  const pts = [100]
  for (const k of ['h24', 'h6', 'h1', 'm5']) pts.push(pts[pts.length - 1] * (1 + ((ch[k] ?? 0) / 100) / 3))
  return Array.from({ length: 10 }, (_, i) => {
    const t = (i / 9) * (pts.length - 1)
    const lo = Math.floor(t), hi = Math.min(lo + 1, pts.length - 1)
    return Math.round((pts[lo] + (pts[hi] - pts[lo]) * (t - lo)) * 100) / 100
  })
}

function fingerprint(b: Any): Record<string, number | null> {
  if (b.fingerprint?.dimensions) return Object.fromEntries(b.fingerprint.dimensions.map((d: Any) => [d.label, d.risk]))
  const rules: Record<string, Any> = Object.fromEntries((b.risk?.rules ?? []).map((r: Any) => [r.rule, r]))
  const dim = (name: string) => {
    const r = rules[name]
    return r?.maxPoints ? Math.round((100 * r.points) / r.maxPoints) : null
  }
  return {
    Liquidez: dim('liquidity_depth'),
    'Churn vol/liq': dim('volume_liquidity_churn'),
    Volatilidade: dim('price_volatility_h1'),
    'Idade do pool': dim('pool_age'),
    'Holders & score': dim('gt_score_holders'),
    'Pressão vendedora': dim('sell_pressure_h1'),
  }
}

function mapBriefs(briefsRaw: Any[]): { pools: Pool[]; briefs: DeepSignalData['briefs']; decisions: DeepSignalData['decisions'] } {
  const pools: Pool[] = []
  const briefs: DeepSignalData['briefs'] = []
  const decisions: DeepSignalData['decisions'] = []
  for (const b of briefsRaw) {
    const p = b.pool, ti = b.tokenInfo ?? {}
    const completeness = b.risk?.evidenceCompleteness ?? 0.6
    const confidence = typeof b.confidence?.score === 'number'
      ? b.confidence.score / 100
      : Math.max(0.05, Math.min(1, completeness - 0.08 * (b.insufficientEvidence?.length ?? 0)))
    const decision: Decision = b.confidence?.conclusionsRefused ? 'INSUFFICIENT_EVIDENCE' : confidence < 0.35 ? 'INSUFFICIENT_EVIDENCE' : (b.decision as Decision)
    pools.push({
      id: p.poolAddress, pair: p.name, token: ti.symbol ?? p.name.split('/')[0].trim(), dex: p.dex ?? '—',
      priceUsd: p.baseTokenPriceUsd ?? 0, liquidityUsd: p.reserveUsd ?? 0,
      volume1hUsd: p.volumeUsd?.h1 ?? 0, volume24hUsd: p.volumeUsd?.h24 ?? 0,
      change1hPct: p.priceChangePct?.h1 ?? 0, change24hPct: p.priceChangePct?.h24 ?? 0,
      txns1h: (p.transactionsH1?.buys ?? 0) + (p.transactionsH1?.sells ?? 0),
      holders: ti.holdersCount ?? null, top10Pct: ti.topHoldersPct ?? null,
      spark: sparkFrom(p), decision, riskScore: b.risk?.riskScore ?? 50,
      anomaly: b.risk?.anomalies?.[0]?.explanation ?? null, source: 'coingecko-mcp',
      confidence: Math.round(confidence * 100) / 100, evidenceCompleteness: completeness,
      fingerprint: fingerprint(b), fingerprintSignature: b.fingerprint?.signature, fingerprintDims: b.fingerprint?.dimensions,
      confidenceBand: b.confidence?.band, confidenceFactors: b.confidence?.factors, conclusionsRefused: b.confidence?.conclusionsRefused,
      confidenceCaveat: b.confidence?.caveat, confidenceCapped: b.confidence?.capped, relevantGaps: b.confidence?.relevantGaps,
      briefId: b.id, ledgerRefs: b.ledgerRefs ?? [],
      rules: b.risk?.rules ?? [], insufficient: [...(b.insufficientEvidence ?? []), ...(b.confidence?.missing ?? [])],
    })
    briefs.push({
      id: b.id, pair: p.name, decision, hypothesis: b.hypotheses?.[0] ?? '—',
      evidenceFor: b.supportingEvidence ?? [], evidenceAgainst: (b.risk?.anomalies ?? []).map((a: Any) => a.explanation),
      insufficient: b.insufficientEvidence ?? [],
      verdict: `${decision} · risco ${b.risk?.riskScore}/100 (${b.risk?.riskBand}) · completude ${Math.round(completeness * 100)}%. Paper-only.`,
      evidenceId: b.ledgerRefs?.[0] ?? '', confidence: Math.round(confidence * 100) / 100,
    })
    decisions.push({
      id: b.id.slice(-8), time: String(b.timestampUtc).slice(11, 19), pair: p.name, decision,
      reason: (b.hypotheses?.[0] ?? '').slice(0, 220), evidenceId: b.ledgerRefs?.[0] ?? '',
      // 026 P5: banda "high" exige zero lacunas relevantes (backend já capa; cliente reforça)
      confidence: b.confidence?.band ?? (confidence >= 0.75 && (b.confidence?.relevantGaps?.length ?? (b.insufficientEvidence?.length ?? 0)) === 0 ? 'high' : confidence >= 0.5 ? 'medium' : confidence >= 0.35 ? 'low' : 'refused'),
    })
  }
  return { pools, briefs, decisions }
}

/** API real do agente (backend :8790). Falha → snapshot real embutido do último ciclo. */
export async function loadData(): Promise<DeepSignalData> {
  try {
    const briefsRes = (await getJson('/api/briefs')) as Any
    const briefsRaw: Any[] = briefsRes.briefs ?? []
    if (briefsRaw.length === 0) throw new Error('no briefs')
    const [ledgerRes, alertsRes, cycleRes, paperRes, activityRes] = await Promise.all([
      getJson('/api/evidence').catch(() => getJson('/api/ledger').catch(() => ({ entries: [] }))),
      getJson('/api/alerts').catch(() => ({ alerts: [] })),
      getJson('/api/cycle').catch(() => ({})),
      getJson('/api/paper').catch(() => ({ data: [] })),
      getJson('/api/activity').catch(() => ({ data: [] })),
    ]) as Any[]
    const mapped = mapBriefs(briefsRaw)
    return {
      mode: 'live',
      generatedAt: new Date().toISOString(),
      cycle: 1,
      cycleId: briefsRes.cycleId ?? undefined,
      poolsScanned: cycleRes.poolsScanned ?? mapped.pools.length,
      pools: mapped.pools,
      briefs: mapped.briefs,
      decisions: mapped.decisions,
      paperRecords: paperRes.data ?? [],
      paperSummary: paperRes.summary ?? null,
      activity: activityRes.data ?? [],
      evidence: (ledgerRes.entries ?? ledgerRes.data ?? []).map((e: Any) => ({
        id: e.id, label: String(e.endpoint).split('?')[0].replace('GET ', ''), endpoint: e.endpoint,
        timestamp: e.timestamp ?? e.timestampUtc, sha256: e.sha256, methodology: e.methodology, verified: !!e.verified,
        transport: e.transport, cycleId: e.cycleId, payloadBytes: e.payloadBytes, payloadPreview: e.payloadPreview,
      })),
      alerts: (alertsRes.data ?? alertsRes.alerts ?? []).slice(-20).map((a: Any) => ({
        id: a.id, time: String(a.time ?? a.timestampUtc).slice(11, 16),
        level: a.level ?? (a.severity === 'high' ? 'risk' : a.severity === 'warn' ? 'watch' : 'info'), text: a.text ?? a.message,
      })),
    }
  } catch {
    return realSnapshot
  }
}

/** Sonda leve para o Activity Monitor (tempo real quando a API está ligada). */
export async function pollCycle(): Promise<{ cycleId: string | null; poolsScanned?: number } | null> {
  try {
    const h = (await getJson('/api/health', 2000)) as Any
    return { cycleId: h.lastCycleId ?? null }
  } catch {
    return null
  }
}

/** Actividade real do agente para o monitor em tempo real. */
export async function fetchActivity(): Promise<import('./types').ActivityRecord[] | null> {
  try {
    const r = (await getJson('/api/activity', 2500)) as Any
    return (r.data ?? []) as import('./types').ActivityRecord[]
  } catch {
    return null
  }
}
