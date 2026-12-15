import { useMemo, useState } from 'react'
import { Fingerprint, Gauge, Info } from 'lucide-react'
import { confidenceBadgeFor, confidenceOf, decisionMeta, type Pool } from '../lib/types'

const FALLBACK_DIMS = ['Liquidez', 'Churn vol/liq', 'Volatilidade', 'Idade do pool', 'Holders & score', 'Pressão vendedora']

/** Risk Fingerprint: radar multidimensional (0 = sem risco na dimensão, 100 = risco máximo). */
export function RiskFingerprint({ pool, pools }: { pool: Pool; pools: Pool[] }) {
  const [compare, setCompare] = useState(true)
  const DIMS = useMemo(() => pool.fingerprintDims?.map((d) => d.label) ?? Object.keys(pool.fingerprint ?? {}).length ? (pool.fingerprintDims?.map((d) => d.label) ?? Object.keys(pool.fingerprint ?? {})) : FALLBACK_DIMS, [pool])
  const baseline = useMemo(() => {
    const out: Record<string, number> = {}
    for (const d of DIMS) {
      const vals = pools.map((p) => p.fingerprint?.[d]).filter((v): v is number => typeof v === 'number')
      out[d] = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 50
    }
    return out
  }, [pools, DIMS])

  const cx = 170, cy = 160, R = 105
  const pt = (i: number, v: number) => {
    const a = (i / DIMS.length) * Math.PI * 2 - Math.PI / 2
    return `${cx + Math.cos(a) * R * (v / 100)},${cy + Math.sin(a) * R * (v / 100)}`
  }
  const poly = (src: Record<string, number | null>) => DIMS.map((d, i) => pt(i, src[d] ?? 0)).join(' ')
  const fp = pool.fingerprint ?? {}

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="flex items-center gap-2 text-lg font-extrabold"><Fingerprint size={18} className="text-teal-300" aria-hidden /> Risk Fingerprint — {pool.pair}</h3>
        <label className="ml-auto flex cursor-pointer items-center gap-2 text-sm text-slate-300">
          <input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} className="h-4 w-4 accent-teal-400" />
          Comparar com a média do ciclo
        </label>
      </div>
      <div className="mt-3 grid items-center gap-4 sm:grid-cols-[auto_1fr]">
        <svg viewBox="-30 0 400 320" className="mx-auto w-full max-w-[340px]" role="img" aria-label={`Fingerprint de risco de ${pool.pair}: ${DIMS.map((d) => `${d} ${fp[d] ?? 'indisponível'}`).join(', ')}`}>
          {[25, 50, 75, 100].map((r) => (
            <polygon key={r} points={DIMS.map((_, i) => pt(i, r)).join(' ')} fill="none" stroke="rgba(148,163,184,.18)" />
          ))}
          {DIMS.map((d, i) => {
            const a = (i / DIMS.length) * Math.PI * 2 - Math.PI / 2
            return (
              <g key={d}>
                <line x1={cx} y1={cy} x2={cx + Math.cos(a) * R} y2={cy + Math.sin(a) * R} stroke="rgba(148,163,184,.18)" />
                <text x={cx + Math.cos(a) * (R + 26)} y={cy + Math.sin(a) * (R + 18)} textAnchor="middle" fontSize="10.5" fill="#cbd5e1">{d}</text>
                <text x={cx + Math.cos(a) * (R + 26)} y={cy + Math.sin(a) * (R + 18) + 13} textAnchor="middle" fontSize="10" fontWeight="700" fill={decisionMeta[pool.decision].color}>{fp[d] ?? 'n/d'}</text>
              </g>
            )
          })}
          {compare && <polygon points={poly(baseline)} fill="rgba(148,163,184,.14)" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />}
          <polygon points={poly(fp)} fill={`${decisionMeta[pool.decision].color}33`} stroke={decisionMeta[pool.decision].color} strokeWidth="2.5" strokeLinejoin="round" />
          {DIMS.map((d, i) => {
            if (typeof fp[d] !== 'number') return null
            const [x, y] = pt(i, fp[d] as number).split(',').map(Number)
            return <circle key={d} cx={x} cy={y} r="4" fill={decisionMeta[pool.decision].color} stroke="#040b14" strokeWidth="1.5" />
          })}
        </svg>
        <div>
          <ul className="space-y-2 text-sm">
            {DIMS.map((d) => {
              const v = fp[d]
              const dimInfo = pool.fingerprintDims?.find((x) => x.label === d)
              const rule = pool.rules?.find((r) => ({
                Liquidez: 'liquidity_depth', 'Churn vol/liq': 'volume_liquidity_churn', Volatilidade: 'price_volatility_h1',
                'Idade do pool': 'pool_age', 'Holders & score': 'gt_score_holders', 'Pressão vendedora': 'sell_pressure_h1',
              }[d] === r.rule))
              return (
                <li key={d} className="rounded-lg bg-white/5 p-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex-1 font-semibold">{d}</span>
                    {rule && <span className="chip" style={{ color: rule.status === 'FAIL' ? '#fb7185' : rule.status === 'WARN' ? '#fbbf24' : rule.status === 'PASS' ? '#2dd4bf' : '#94a3b8', background: 'rgba(255,255,255,.06)', borderColor: 'transparent' }}>{rule.status}</span>}
                    <span className="mono font-bold" style={{ color: typeof v !== 'number' ? '#94a3b8' : v >= 70 ? '#fb7185' : v >= 45 ? '#fbbf24' : '#2dd4bf' }}>{typeof v === 'number' ? `${v}/100` : 'indisponível'}</span>
                  </div>
                  {typeof v === 'number'
                    ? <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full" style={{ width: `${v}%`, background: v >= 70 ? '#fb7185' : v >= 45 ? '#fbbf24' : '#2dd4bf' }} /></div>
                    : <p className="mt-1 text-xs text-slate-500">Dimensão não medida — nunca imputada.</p>}
                  {dimInfo && <p className="mt-1 text-xs leading-relaxed text-slate-400">{dimInfo.note}{dimInfo.rawValue !== null ? <span className="mono"> · {dimInfo.rawValue} {dimInfo.rawUnit}</span> : null}</p>}
                  {!dimInfo && rule && <p className="mt-1 text-xs leading-relaxed text-slate-400">{rule.reason} <span className="mono">({rule.evidence})</span></p>}
                </li>
              )
            })}
          </ul>
          <p className="mt-2 flex gap-1 text-xs text-slate-500"><Info size={13} className="mt-0.5 shrink-0" aria-hidden /> Vector de risco multidimensional do backend (0 = baixo, 100 = alto; indisponível nunca é imputado). Linha tracejada = média do ciclo.{pool.fingerprintSignature ? <> Assinatura: <span className="mono text-teal-300">{pool.fingerprintSignature}</span></> : null}</p>
        </div>
      </div>
    </div>
  )
}

/** Confidence Engine: distribuição e detalhe de confiança por pool. */
export function ConfidenceEngine({ pools, selected, onSelect }: { pools: Pool[]; selected: Pool | null; onSelect: (p: Pool) => void }) {
  const buckets = useMemo(() => {
    const b = { high: 0, medium: 0, low: 0, refused: 0 }
    pools.forEach((p) => {
      const c = confidenceOf(p)
      if (c >= 0.75) b.high++
      else if (c >= 0.5) b.medium++
      else if (c >= 0.35) b.low++
      else b.refused++
    })
    return b
  }, [pools])
  const total = Math.max(pools.length, 1)

  return (
    <div>
      <h3 className="flex items-center gap-2 text-lg font-extrabold"><Gauge size={18} className="text-teal-300" aria-hidden /> Confidence Engine</h3>
      <p className="mt-1 text-sm text-slate-400">Confiança = completude de evidência do Risk Gate, com caps por lacuna (Directiva 026 P5): qualquer lacuna declarada limita a 89% — confiança absoluta nunca é apresentada; qualquer lacuna relevante limita a 74%, pelo que a banda «alta» exige zero lacunas relevantes e surge sempre com ressalva explícita. Abaixo de 35% o agente recusa concluir.</p>
      <div className="mt-4 flex h-5 overflow-hidden rounded-full" role="img" aria-label={`Distribuição de confiança: alta ${buckets.high}, média ${buckets.medium}, baixa ${buckets.low}, recusada ${buckets.refused}`}>
        {([['high', '#2dd4bf'], ['medium', '#fbbf24'], ['low', '#fb923c'], ['refused', '#94a3b8']] as const).map(([k, color]) => (
          <div key={k} style={{ width: `${(buckets[k] / total) * 100}%`, background: color }} title={`${k}: ${buckets[k]}`} />
        ))}
      </div>
      <ul className="mt-2 flex flex-wrap gap-2 text-xs">
        <li className="chip" style={{ color: '#2dd4bf', background: 'rgba(45,212,191,.12)', borderColor: 'transparent' }}>Alta ≥75% · {buckets.high}</li>
        <li className="chip" style={{ color: '#fbbf24', background: 'rgba(251,191,36,.12)', borderColor: 'transparent' }}>Média 50–74% · {buckets.medium}</li>
        <li className="chip" style={{ color: '#fb923c', background: 'rgba(251,146,60,.12)', borderColor: 'transparent' }}>Baixa 35–49% · {buckets.low}</li>
        <li className="chip" style={{ color: '#94a3b8', background: 'rgba(148,163,184,.14)', borderColor: 'transparent' }}>Recusado &lt;35% · {buckets.refused}</li>
      </ul>
      <ul className="scroll-thin mt-4 max-h-56 space-y-1.5 overflow-y-auto pr-1" aria-label="Confiança por pool">
        {[...pools].sort((a, b) => confidenceOf(b) - confidenceOf(a)).map((p) => {
          const c = confidenceOf(p)
          const badge = confidenceBadgeFor(p)
          return (
            <li key={p.id}>
              <button onClick={() => onSelect(p)} aria-pressed={selected?.id === p.id}
                className={`flex w-full flex-wrap items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-white/5 ${selected?.id === p.id ? 'bg-teal-300/10' : ''}`}>
                <span className="min-w-24 flex-1 truncate font-semibold">{p.pair}</span>
                <span className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10"><span className="block h-full" style={{ width: `${c * 100}%`, background: badge.color }} /></span>
                <span className="chip" style={{ color: badge.color, background: badge.bg, borderColor: 'transparent' }}>{badge.label}</span>
                {(p.insufficient?.length ?? 0) > 0 && <span className="text-[11px] text-slate-400">{p.insufficient!.length} lacuna(s)</span>}
              </button>
            </li>
          )
        })}
      </ul>
      {selected?.confidenceFactors && (
        <div className="mt-3 rounded-xl bg-white/5 p-3 text-sm" aria-live="polite">
          <p className="font-bold">Factores de confiança — {selected.pair} <span className="mono text-teal-300">{Math.round(confidenceOf(selected) * 100)}/100</span>{selected.confidenceBand ? <span className="text-slate-400"> · banda {selected.confidenceBand}</span> : null}{selected.confidenceCapped ? <span className="text-amber-300"> · cap de completude aplicado</span> : null}</p>
          {selected.confidenceCaveat && <p className="mt-1 rounded-lg border border-amber-300/25 bg-amber-300/5 p-2 text-xs text-amber-100" role="note">{selected.confidenceCaveat}</p>}
          <ul className="mt-2 space-y-1.5">
            {selected.confidenceFactors.map((f) => (
              <li key={f.factor}>
                <div className="flex items-center gap-2"><span className="mono flex-1 truncate text-xs">{f.factor}</span><span className="mono text-xs">{f.points}/{f.maxPoints}</span></div>
                <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-teal-400" style={{ width: `${(f.points / f.maxPoints) * 100}%` }} /></div>
                <p className="text-[11px] text-slate-500">{f.note}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      {selected && (selected.insufficient?.length ?? 0) > 0 && (
        <div className="mt-3 rounded-xl border border-slate-400/20 bg-slate-400/5 p-3 text-sm" aria-live="polite">
          <p className="font-bold">Insufficient evidence — {selected.pair}</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">{selected.insufficient!.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      )}
    </div>
  )
}
