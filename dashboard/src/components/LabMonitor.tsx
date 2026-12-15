import { useEffect, useMemo, useRef, useState } from 'react'
import { Activity, Beaker, Pause, Play, Radio } from 'lucide-react'
import { fetchActivity, pollCycle } from '../lib/api'
import { decisionMeta, type ActivityRecord, type DeepSignalData, type PaperRecord, type Pool } from '../lib/types'

/* ---------------- Paper Trading Laboratory ---------------- */

interface PaperPosition {
  pool: Pool
  action: 'PAPER LONG' | 'OBSERVE' | 'PAPER AVOID'
  allocation: number
  entryPrice: number
  markPct: number // variação 1h observada usada como marca simulada
  pnl: number
  avoidedLoss: number
}

/**
 * Laboratório paper-only: INVESTIGATE abre posição simulada, WATCH observa,
 * AVOID regista perda evitada simulada. A marca usa a variação de 1h observada
 * no snapshot — avaliação retrospectiva simulada, NÃO performance real.
 */
export function PaperLab({ pools, records, summary }: { pools: Pool[]; records?: PaperRecord[]; summary?: DeepSignalData['paperSummary'] }) {
  const [capital, setCapital] = useState(10000)
  const positions = useMemo<PaperPosition[]>(() => {
    const longs = pools.filter((p) => p.decision === 'INVESTIGATE')
    const perLong = longs.length ? (capital * 0.8) / longs.length : 0
    return pools.map((p) => {
      const action = p.decision === 'INVESTIGATE' ? 'PAPER LONG' : p.decision === 'AVOID' ? 'PAPER AVOID' : 'OBSERVE'
      const allocation = action === 'PAPER LONG' ? perLong : 0
      const pnl = allocation * (p.change1hPct / 100)
      const avoidedLoss = action === 'PAPER AVOID' && p.change1hPct < 0 ? (capital * 0.8 / Math.max(longs.length, 1)) * (-p.change1hPct / 100) : 0
      return { pool: p, action, allocation, entryPrice: p.priceUsd, markPct: p.change1hPct, pnl, avoidedLoss }
    })
  }, [pools, capital])

  const totalPnl = positions.reduce((a, x) => a + x.pnl, 0)
  const totalAvoided = positions.reduce((a, x) => a + x.avoidedLoss, 0)
  const equity = useMemo(() => {
    let acc = capital
    return positions.filter((x) => x.action === 'PAPER LONG').map((x) => { acc += x.pnl; return acc })
  }, [positions, capital])
  const eqMin = Math.min(capital, ...equity), eqMax = Math.max(capital, ...equity)
  const eqPts = equity.map((v, i) => `${(i / Math.max(equity.length - 1, 1)) * 260},${56 - ((v - eqMin) / Math.max(eqMax - eqMin, 1)) * 48}`).join(' ')

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="flex items-center gap-2 text-lg font-extrabold"><Beaker size={18} className="text-teal-300" aria-hidden /> Paper Trading Laboratory</h3>
        <span className="chip" style={{ color: '#fbbf24', background: 'rgba(251,191,36,.12)', borderColor: 'transparent' }}>Simulação · 0 fundos reais</span>
      </div>
      <p className="mt-1 text-sm leading-relaxed text-slate-400">
        INVESTIGATE abre <strong className="text-slate-200">paper long</strong> simulado (80% do capital repartido), WATCH apenas observa,
        AVOID regista a perda que teria sido evitada. A marca de avaliação usa a variação de 1h observada no snapshot — é uma
        <strong className="text-slate-200"> avaliação retrospectiva simulada</strong>, não performance real nem promessa de retorno.
      </p>
      {records && records.length > 0 && (
        <div className="mt-4 rounded-xl border border-teal-300/15 bg-teal-300/5 p-4">
          <p className="font-bold">Registo paper do backend ({records.length} decisões simuladas)</p>
          {summary && (
            <p className="mt-1 text-sm text-slate-300">
              Abertas {summary.open} · avaliadas {summary.evaluated}
              {summary.investigateAvgNetReturnPct !== null ? ` · retorno líquido médio INVESTIGATE ${summary.investigateAvgNetReturnPct}% (sim.)` : ''}
              {summary.avoidAccuracyPct !== null ? ` · precisão AVOID ${summary.avoidAccuracyPct}%` : ''}
            </p>
          )}
          <ul className="scroll-thin mt-2 max-h-36 space-y-1 overflow-y-auto text-sm">
            {[...records].reverse().slice(0, 12).map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-2 rounded-lg bg-black/20 px-2 py-1.5">
                <span className="font-semibold">{r.poolName}</span>
                <span className="chip" style={{ color: '#2dd4bf', background: 'rgba(45,212,191,.1)', borderColor: 'transparent' }}>{r.decision}</span>
                <span className="mono text-xs text-slate-400">notional ${r.hypotheticalNotionalUsd} · risco {r.riskScore} · confiança {r.confidenceScore}</span>
                <span className="mono ml-auto text-xs">{r.status}{r.evaluation ? ` · ${r.evaluation.outcome} ${r.evaluation.netReturnPct !== null ? `${r.evaluation.netReturnPct}% líq.` : ''}` : ''}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-slate-500">Decisões paper reais do agente (append-only), avaliadas em ciclos seguintes com taxas e slippage estimados declarados. O simulador abaixo permite explorar alocações alternativas sobre o snapshot.</p>
        </div>
      )}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_280px]">
        <div>
          <label className="block text-sm font-semibold" htmlFor="paper-capital">
            Capital simulado: <span className="mono text-teal-300">${capital.toLocaleString('pt-PT')}</span>
          </label>
          <input id="paper-capital" type="range" min={1000} max={50000} step={1000} value={capital}
            onChange={(e) => setCapital(Number(e.target.value))} className="mt-2 w-full accent-teal-400" aria-describedby="paper-capital-hint" />
          <p id="paper-capital-hint" className="text-xs text-slate-500">Ajuste para recalcular posições e P&amp;L simulados instantaneamente.</p>
          <div className="scroll-thin mt-3 max-h-64 overflow-y-auto rounded-xl border border-white/5">
            <table className="w-full min-w-[520px] text-left text-sm">
              <caption className="sr-only">Posições simuladas do laboratório paper</caption>
              <thead><tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-3 py-2">Pool</th><th className="px-3 py-2">Acção simulada</th><th className="px-3 py-2">Alocação</th><th className="px-3 py-2">Marca 1h</th><th className="px-3 py-2">P&amp;L sim.</th>
              </tr></thead>
              <tbody>
                {positions.map((x) => (
                  <tr key={x.pool.id} className="border-b border-white/5">
                    <td className="px-3 py-2 font-semibold">{x.pool.pair}</td>
                    <td className="px-3 py-2"><span className="chip" style={{ color: decisionMeta[x.pool.decision].color, background: decisionMeta[x.pool.decision].bg, borderColor: 'transparent' }}>{x.action}</span></td>
                    <td className="mono px-3 py-2">{x.allocation ? `$${x.allocation.toFixed(0)}` : '—'}</td>
                    <td className="mono px-3 py-2" style={{ color: x.markPct >= 0 ? '#2dd4bf' : '#fb7185' }}>{x.markPct >= 0 ? '+' : ''}{x.markPct.toFixed(1)}%</td>
                    <td className="mono px-3 py-2" style={{ color: x.pnl > 0 ? '#2dd4bf' : x.pnl < 0 ? '#fb7185' : '#94a3b8' }}>
                      {x.action === 'PAPER LONG' ? `${x.pnl >= 0 ? '+' : ''}$${x.pnl.toFixed(2)}` : x.avoidedLoss > 0 ? `evitou −$${x.avoidedLoss.toFixed(2)}` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="rounded-xl bg-white/5 p-4">
          <p className="text-[11px] uppercase tracking-wider text-slate-400">Equity simulada (paper longs)</p>
          <p className="mono mt-1 text-2xl font-extrabold" style={{ color: totalPnl >= 0 ? '#2dd4bf' : '#fb7185' }}>
            ${(capital + totalPnl).toLocaleString('pt-PT', { maximumFractionDigits: 0 })}
          </p>
          <p className="text-sm text-slate-400">P&amp;L simulado: <span className="mono" style={{ color: totalPnl >= 0 ? '#2dd4bf' : '#fb7185' }}>{totalPnl >= 0 ? '+' : ''}${totalPnl.toFixed(2)}</span> ({((totalPnl / capital) * 100).toFixed(2)}%)</p>
          <p className="text-sm text-slate-400">Perdas evitadas (AVOID): <span className="mono text-teal-300">+${totalAvoided.toFixed(2)}</span> simulados</p>
          {equity.length > 1 && (
            <svg viewBox="0 0 260 64" className="mt-3 w-full" role="img" aria-label="Curva de equity simulada das posições paper long">
              <polyline points={`0,${56 - ((capital - eqMin) / Math.max(eqMax - eqMin, 1)) * 48} ${eqPts}`} fill="none" stroke={totalPnl >= 0 ? '#2dd4bf' : '#fb7185'} strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
          )}
          <p className="mt-2 text-xs leading-relaxed text-slate-500">Metodologia: entrada ao preço do snapshot, marca = variação 1h observada. Sem slippage, taxas ou liquidez executável — por isso é um laboratório, não um backtest de trading.</p>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Agent Activity Monitor ---------------- */

interface ActivityEvent { id: number; time: string; kind: 'scan' | 'evidence' | 'gate' | 'decision' | 'alert' | 'system'; text: string }

function seedEvents(data: DeepSignalData): ActivityEvent[] {
  if (data.activity && data.activity.length > 0) {
    return data.activity.map((a: ActivityRecord, i: number) => ({
      id: i,
      time: a.timestampUtc.slice(11, 19),
      kind: (a.phase === 'discovery' || a.phase === 'scan' ? 'scan' : a.phase === 'evidence' || a.phase === 'ledger' ? 'evidence' : a.phase === 'risk' || a.phase === 'gate' ? 'gate' : a.phase === 'decision' || a.phase === 'brief' ? 'decision' : a.phase === 'alert' ? 'alert' : 'system') as ActivityEvent['kind'],
      text: `${a.action} — ${a.detail}${a.durationMs ? ` (${a.durationMs}ms)` : ''}${a.status === 'error' ? ' [ERRO]' : ''}`,
    }))
  }
  const ev: ActivityEvent[] = []
  let i = 0
  const t = (s: string) => s.slice(11, 19)
  ev.push({ id: i++, time: t(data.generatedAt), kind: 'system', text: `Ciclo ${data.cycleId ?? ''} iniciado · ${data.poolsScanned ?? data.pools.length} pools varridos (trending + top volume + novos)` })
  data.evidence.forEach((e) => ev.push({ id: i++, time: t(e.timestamp), kind: 'evidence', text: `Snapshot hasheado ${e.id} · ${e.label} · SHA-256 ${e.sha256.slice(0, 12)}…` }))
  data.decisions.forEach((d) => ev.push({ id: i++, time: d.time, kind: 'decision', text: `${d.pair} → ${decisionMeta[d.decision].label} · evidência ${d.evidenceId}` }))
  data.alerts.slice(0, 6).forEach((a) => ev.push({ id: i++, time: `${a.time}:00`, kind: 'alert', text: a.text }))
  return ev.sort((a, b) => a.time.localeCompare(b.time))
}

const kindMeta: Record<ActivityEvent['kind'], { label: string; color: string }> = {
  scan: { label: 'SCAN', color: '#38bdf8' }, evidence: { label: 'EVIDÊNCIA', color: '#2dd4bf' },
  gate: { label: 'RISK GATE', color: '#fbbf24' }, decision: { label: 'DECISÃO', color: '#a78bfa' },
  alert: { label: 'ALERTA', color: '#fb7185' }, system: { label: 'SISTEMA', color: '#94a3b8' },
}

export function ActivityMonitor({ data }: { data: DeepSignalData }) {
  const all = useMemo(() => seedEvents(data), [data])
  const [shown, setShown] = useState(4)
  const [paused, setPaused] = useState(false)
  const [liveCycle, setLiveCycle] = useState<string | null>(null)
  const listRef = useRef<HTMLUListElement>(null)

  // Replay do ciclo (fallback) ou feed completo (live)
  useEffect(() => {
    if (data.mode === 'live') { setShown(all.length); return }
    if (paused) return
    const id = setInterval(() => setShown((s) => (s >= all.length ? 4 : s + 1)), 1600)
    return () => clearInterval(id)
  }, [all.length, paused, data.mode])

  const [liveEvents, setLiveEvents] = useState<ActivityEvent[] | null>(null)
  // Polling real à API quando disponível (health + actividade)
  useEffect(() => {
    const check = async () => {
      const r = await pollCycle()
      setLiveCycle(r?.cycleId ?? null)
      if (r) {
        const acts = await fetchActivity()
        if (acts) setLiveEvents(acts.map((a, i) => ({
          id: i, time: a.timestampUtc.slice(11, 19),
          kind: (a.phase === 'discovery' ? 'scan' : a.phase === 'evidence' || a.phase === 'ledger' ? 'evidence' : a.phase === 'risk' ? 'gate' : a.phase === 'decision' ? 'decision' : a.phase === 'alert' ? 'alert' : 'system') as ActivityEvent['kind'],
          text: `${a.action} — ${a.detail}${a.durationMs ? ` (${a.durationMs}ms)` : ''}`,
        })))
      }
    }
    check()
    const id = setInterval(check, 15000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' }) }, [shown])

  const visible = liveEvents ?? all.slice(0, shown)
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="flex items-center gap-2 text-lg font-extrabold"><Activity size={18} className="text-teal-300" aria-hidden /> Agent Activity Monitor</h3>
        <span className="chip" style={liveCycle ? { color: '#2dd4bf', background: 'rgba(45,212,191,.12)', borderColor: 'transparent' } : { color: '#fbbf24', background: 'rgba(251,191,36,.12)', borderColor: 'transparent' }}>
          <Radio size={12} aria-hidden /> {liveCycle ? `API ligada · ${liveCycle.slice(0, 22)}…` : 'Replay do último ciclo (API offline)'}
        </span>
        {data.mode !== 'live' && (
          <button onClick={() => setPaused((p) => !p)} className="chip text-slate-200 hover:bg-white/10" aria-pressed={paused}>
            {paused ? <Play size={12} aria-hidden /> : <Pause size={12} aria-hidden />} {paused ? 'Retomar replay' : 'Pausar'}
          </button>
        )}
      </div>
      <p className="mt-1 text-sm text-slate-400">
        {liveCycle
          ? 'A sondar /api/health a cada 15s; novos ciclos do agente aparecem aqui e recarregam os dados.'
          : 'Sem API local: reproduz cronologicamente os eventos reais do ciclo registado (scan → evidência → decisões → alertas).'}
      </p>
      <ul ref={listRef} className="scroll-thin mt-3 max-h-72 space-y-1.5 overflow-y-auto rounded-xl bg-black/30 p-3" aria-live="polite" aria-label="Feed de actividades do agente">
        {visible.map((e) => (
          <li key={e.id} className="flex flex-wrap items-baseline gap-2 text-sm">
            <span className="mono text-xs text-slate-500">{e.time}</span>
            <span className="chip" style={{ color: kindMeta[e.kind].color, background: 'rgba(255,255,255,.05)', borderColor: 'transparent' }}>{kindMeta[e.kind].label}</span>
            <span className="min-w-0 flex-1 leading-relaxed text-slate-200">{e.text}</span>
          </li>
        ))}
        {data.mode !== 'live' && shown < all.length && <li className="mono text-xs text-teal-300/70">▌ a reproduzir ciclo… {shown}/{all.length} eventos</li>}
      </ul>
    </div>
  )
}
