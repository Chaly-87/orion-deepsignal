import { useState } from 'react'
import { decisionMeta, fmtUsd, volLiq, type Pool } from '../lib/types'

export function Sparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const w = 96, h = 30
  const min = Math.min(...data), max = Math.max(...data), range = max - min || 1
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - 3 - ((v - min) / range) * (h - 6)}`).join(' ')
  const color = positive ? '#2dd4bf' : '#fb7185'
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Sparkline ${positive ? 'ascendente' : 'descendente'}`} className="shrink-0">
      <polyline points={`0,${h} ${pts} ${w},${h}`} fill={color} opacity="0.14" stroke="none" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

/** Mapa de risco: x = liquidez (log), y = volume/liquidez. Cor = decisão do Risk Gate. */
export function RiskMap({ pools }: { pools: Pool[] }) {
  const [active, setActive] = useState<Pool | null>(null)
  const W = 640, H = 360, pad = { l: 56, r: 16, t: 18, b: 42 }
  const xs = pools.map((p) => Math.log10(Math.max(p.liquidityUsd, 1)))
  const xMin = Math.floor(Math.min(...xs)), xMax = Math.ceil(Math.max(...xs))
  const yMax = Math.max(4, ...pools.map(volLiq)) * 1.1
  const X = (v: number) => pad.l + ((Math.log10(Math.max(v, 1)) - xMin) / (xMax - xMin || 1)) * (W - pad.l - pad.r)
  const Y = (v: number) => H - pad.b - (v / yMax) * (H - pad.t - pad.b)
  const ticks = Array.from({ length: xMax - xMin + 1 }, (_, i) => xMin + i)

  return (
    <div>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Mapa de risco: liquidez versus rácio volume/liquidez, cor por decisão">
          {/* zona de investigação vol/liq > 1 */}
          <rect x={pad.l} y={Y(yMax)} width={W - pad.l - pad.r} height={Y(1) - Y(yMax)} fill="rgba(251,191,36,.06)" />
          <line x1={pad.l} x2={W - pad.r} y1={Y(1)} y2={Y(1)} stroke="rgba(251,191,36,.5)" strokeDasharray="5 4" />
          <text x={W - pad.r - 4} y={Y(1) - 6} textAnchor="end" fontSize="11" fill="#fbbf24">vol/liq = 1× — zona de investigação</text>
          <text x={pad.l + 4} y={Y(yMax) + 14} fontSize="11" fill="#8fb3ad">pool fino + fluxo intenso</text>
          <text x={W - pad.r - 4} y={H - pad.b - 8} textAnchor="end" fontSize="11" fill="#8fb3ad">pool profundo, fluxo normal</text>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={X(10 ** t)} x2={X(10 ** t)} y1={pad.t} y2={H - pad.b} stroke="rgba(148,163,184,.12)" />
              <text x={X(10 ** t)} y={H - pad.b + 18} textAnchor="middle" fontSize="11" fill="#8fb3ad">{t >= 6 ? `$${10 ** (t - 6)}M` : `$${10 ** (t - 3)}k`}</text>
            </g>
          ))}
          {[0, 1, 2, 3, 4].filter((v) => v <= yMax).map((v) => (
            <g key={v}>
              <line x1={pad.l} x2={W - pad.r} y1={Y(v)} y2={Y(v)} stroke="rgba(148,163,184,.10)" />
              <text x={pad.l - 8} y={Y(v) + 4} textAnchor="end" fontSize="11" fill="#8fb3ad">{v}×</text>
            </g>
          ))}
          <text x={(W + pad.l) / 2} y={H - 4} textAnchor="middle" fontSize="12" fill="#cbd5e1">Liquidez do pool (escala log)</text>
          <text x={14} y={H / 2} textAnchor="middle" fontSize="12" fill="#cbd5e1" transform={`rotate(-90 14 ${H / 2})`}>Volume 1h / liquidez</text>
          {pools.map((p) => (
            <g key={p.id} onMouseEnter={() => setActive(p)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(p)} onBlur={() => setActive(null)} tabIndex={0} role="button"
              aria-label={`${p.pair}: liquidez ${fmtUsd(p.liquidityUsd)}, vol/liq ${volLiq(p).toFixed(2)}×, decisão ${decisionMeta[p.decision].label}`} className="cursor-pointer">
              <circle cx={X(p.liquidityUsd)} cy={Y(volLiq(p))} r={active?.id === p.id ? 11 : 8} fill={decisionMeta[p.decision].color} fillOpacity="0.85" stroke="#040b14" strokeWidth="2" />
              <text x={X(p.liquidityUsd)} y={Y(volLiq(p)) - 13} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#e6f4f1">{p.token}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="mt-3 min-h-12 rounded-xl border border-teal-300/15 bg-teal-300/5 px-4 py-3 text-sm" aria-live="polite">
        {active ? (
          <p><strong>{active.pair}</strong> · liquidez {fmtUsd(active.liquidityUsd)} · vol/liq {volLiq(active).toFixed(2)}× · risco {active.riskScore}/100 · <span style={{ color: decisionMeta[active.decision].color }} className="font-bold">{decisionMeta[active.decision].label}</span>{active.anomaly ? ` — ${active.anomaly}` : ''}</p>
        ) : (
          <p className="text-slate-400">Passe o cursor (ou use Tab) sobre um ponto. Um rácio elevado é um <em>sinal para investigação</em> — nunca prova automática de fraude.</p>
        )}
      </div>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Legenda de decisões">
        {(Object.keys(decisionMeta) as Array<keyof typeof decisionMeta>).map((k) => (
          <li key={k} className="chip" style={{ color: decisionMeta[k].color, background: decisionMeta[k].bg, borderColor: 'transparent' }}>{decisionMeta[k].label}</li>
        ))}
      </ul>
    </div>
  )
}
