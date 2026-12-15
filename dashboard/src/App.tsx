import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Activity, AlertTriangle, Bell, BookOpenCheck, BrainCircuit, CheckCircle2, Coins,
  DatabaseZap, FileSearch, Fingerprint, Gauge, History, Radar, Scale, ShieldAlert, ShieldCheck, Waves, XCircle,
} from 'lucide-react'
const Hero3D = lazy(() => import('./components/Hero3D'))
import { RiskMap, Sparkline } from './components/Charts'
import EvidenceExplorer from './components/EvidenceExplorer'
const MarketRadar = lazy(() => import('./components/MarketRadar'))
import { ConfidenceEngine, RiskFingerprint } from './components/Fingerprint'
import { ActivityMonitor, PaperLab } from './components/LabMonitor'
import { confidenceBadgeFor } from './lib/types'
import { loadData } from './lib/api'
import { decisionMeta, fmtPrice, fmtUsd, volLiq, type DeepSignalData, type Decision, type Pool } from './lib/types'

gsap.registerPlugin(ScrollTrigger)

function DecisionBadge({ d }: { d: Decision }) {
  const m = decisionMeta[d]
  return <span className="chip whitespace-nowrap" style={{ color: m.color, background: m.bg, borderColor: 'transparent' }}>{m.label}</span>
}

function RiskBar({ score }: { score: number }) {
  const color = score >= 70 ? '#fb7185' : score >= 45 ? '#fbbf24' : '#2dd4bf'
  return (
    <div className="flex items-center gap-2" aria-label={`Pontuação de risco ${score} de 100`}>
      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full" style={{ width: `${score}%`, background: color }} />
      </div>
      <span className="mono text-xs">{score}</span>
    </div>
  )
}

export default function App() {
  const [data, setData] = useState<DeepSignalData | null>(null)
  const [filter, setFilter] = useState<'ALL' | Decision>('ALL')
  const [selected, setSelected] = useState<Pool | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => { loadData().then(setData) }, [])

  useEffect(() => {
    if (!data || !rootRef.current) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.reveal', { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' })
      gsap.utils.toArray<HTMLElement>('.scroll-reveal').forEach((el) => {
        gsap.fromTo(el, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } })
      })
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count || 0)
        const obj = { v: 0 }
        gsap.to(obj, { v: target, duration: 1.4, ease: 'power2.out', onUpdate: () => { el.textContent = String(Math.round(obj.v)) } })
      })
    }, rootRef)
    return () => ctx.revert()
  }, [data])

  const pools = useMemo(() => {
    if (!data) return []
    const sorted = [...data.pools].sort((a, b) => volLiq(b) - volLiq(a))
    return filter === 'ALL' ? sorted : sorted.filter((p) => p.decision === filter)
  }, [data, filter])

  const counts = useMemo(() => {
    const c: Record<Decision, number> = { INVESTIGATE: 0, WATCH: 0, AVOID: 0, INSUFFICIENT_EVIDENCE: 0 }
    data?.pools.forEach((p) => { c[p.decision]++ })
    return c
  }, [data])

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center" role="status" aria-label="A carregar ORION DeepSignal">
        <div className="text-center">
          <Radar className="mx-auto animate-spin text-teal-300" size={36} aria-hidden />
          <p className="mt-4 text-sm tracking-widest text-slate-400">ORION DEEPSIGNAL — A INICIAR CICLO DE INVESTIGAÇÃO…</p>
        </div>
      </div>
    )
  }

  const anomalies = data.pools.filter((p) => p.anomaly).length

  return (
    <div ref={rootRef} className="min-h-screen overflow-x-hidden">
      <a href="#main" className="skip-link">Saltar para o conteúdo</a>

      <header className="sticky top-0 z-40 border-b border-teal-300/10 bg-[#040b14]/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/15 text-teal-300"><Waves size={22} aria-hidden /></span>
            <div>
              <p className="text-base font-extrabold tracking-tight">ORION <span className="text-teal-300">DeepSignal</span></p>
              <p className="text-[11px] uppercase tracking-[.18em] text-slate-400">Powered by LumiaProAI</p>
            </div>
          </div>
          <nav className="ml-auto hidden items-center gap-5 text-sm text-slate-300 lg:flex" aria-label="Secções">
            <a className="hover:text-teal-300" href="#mercados">Mercados</a>
            <a className="hover:text-teal-300" href="#radar">Radar</a>
            <a className="hover:text-teal-300" href="#risco">Mapa de risco</a>
            <a className="hover:text-teal-300" href="#briefs">Briefs</a>
            <a className="hover:text-teal-300" href="#evidencias">Evidence Explorer</a>
            <a className="hover:text-teal-300" href="#laboratorio">Paper Lab</a>
            <a className="hover:text-teal-300" href="#actividade">Actividade</a>
          </nav>
          <span className="chip" style={data.mode === 'live' ? { color: '#2dd4bf', background: 'rgba(45,212,191,.12)', borderColor: 'transparent' } : { color: '#fbbf24', background: 'rgba(251,191,36,.12)', borderColor: 'transparent' }}>
            <span className="pulse-dot inline-block h-2 w-2 rounded-full" style={{ background: data.mode === 'live' ? '#2dd4bf' : '#fbbf24' }} />
            {data.mode === 'live' ? 'API local :8790 ligada' : 'Fallback — evidência embutida'}
          </span>
          <span className="chip text-slate-300">Paper-only · 0 fundos</span>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        {/* HERO */}
        <section className="relative overflow-hidden" aria-label="Resumo do agente">
          <Suspense fallback={<div className="absolute inset-0" style={{ background: 'linear-gradient(160deg,#06182b,#040b14 70%)' }} aria-hidden />}><Hero3D /></Suspense>
          <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-14 sm:px-6 sm:pt-20">
            <p className="reveal chip text-teal-200">Autonomous Solana Research Agent · CoinGecko × Solana</p>
            <h1 className="reveal mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Sinais profundos.<br /><span className="text-teal-300">Evidências reproduzíveis.</span><br />Nenhuma conclusão sem dados.
            </h1>
            <p className="reveal mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              O DeepSignal investiga pools long-tail da Solana de forma autónoma, cruza fontes CoinGecko, formula hipóteses,
              detecta inconsistências — e <strong className="text-white">recusa concluir</strong> quando a evidência não chega.
              Cada número liga a um snapshot hasheado no Evidence Ledger.
            </p>
            <div className="reveal mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" aria-label="Indicadores do ciclo">
              {[
                { icon: Radar, label: 'Pools avaliados', value: data.pools.length },
                { icon: AlertTriangle, label: 'Anomalias sinalizadas', value: anomalies },
                { icon: FileSearch, label: 'INVESTIGATE', value: counts.INVESTIGATE },
                { icon: ShieldAlert, label: 'WATCH / AVOID', value: counts.WATCH + counts.AVOID },
                { icon: Scale, label: 'Recusas por falta de dados', value: counts.INSUFFICIENT_EVIDENCE },
                { icon: Fingerprint, label: 'Entradas de evidência', value: data.evidence.length },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="glass p-4">
                  <Icon size={18} className="text-teal-300" aria-hidden />
                  <p className="mt-2 text-3xl font-extrabold" data-count={value}>0</p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-slate-400">{label}</p>
                </div>
              ))}
            </div>
            <p className="reveal mt-5 text-xs text-slate-400">
              Ciclo autónomo #{data.cycle} · gerado em {new Date(data.generatedAt).toLocaleString('pt-PT')} ·{' '}
              {data.mode === 'fallback'
                ? `Snapshot real do ciclo ${data.cycleId ?? ''} (CoinGecko MCP keyless): ${data.poolsScanned ?? data.pools.length} pools varridos, ${data.pools.length} briefs com evidência hasheada. Sparklines derivadas das variações observadas.`
                : 'Dados servidos pela API local do agente (backend com chave CoinGecko, nunca exposta no browser).'}
            </p>
          </div>
        </section>

        {/* MERCADOS */}
        <section id="mercados" className="scroll-reveal mx-auto max-w-7xl px-4 py-12 sm:px-6" aria-labelledby="mercados-h">
          <div className="flex flex-wrap items-end gap-4">
            <div>
              <h2 id="mercados-h" className="flex items-center gap-2 text-2xl font-extrabold sm:text-3xl"><Activity className="text-teal-300" aria-hidden /> Mercados long-tail</h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">Pools Solana ordenados por rácio volume/liquidez. Clique num pool para ver o detalhe da avaliação do Risk Gate.</p>
            </div>
            <div className="ml-auto flex flex-wrap gap-2" role="group" aria-label="Filtrar por decisão">
              {(['ALL', 'INVESTIGATE', 'WATCH', 'AVOID', 'INSUFFICIENT_EVIDENCE'] as const).map((f) => (
                <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
                  className={`chip transition ${filter === f ? 'bg-teal-400 text-[#04211c]' : 'text-slate-300 hover:bg-white/10'}`} style={{ borderColor: 'transparent' }}>
                  {f === 'ALL' ? 'Todos' : decisionMeta[f].label}
                </button>
              ))}
            </div>
          </div>

          <div className="glass mt-6 overflow-x-auto scroll-thin">
            <table className="w-full min-w-[880px] text-left text-sm">
              <caption className="sr-only">Pools Solana avaliados pelo DeepSignal com decisão do Risk Gate</caption>
              <thead>
                <tr className="border-b border-teal-300/10 text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3">Pool</th><th className="px-4 py-3">Preço</th><th className="px-4 py-3">Liquidez</th>
                  <th className="px-4 py-3">Vol 1h</th><th className="px-4 py-3">Vol/Liq</th><th className="px-4 py-3">24h</th>
                  <th className="px-4 py-3">Tendência</th><th className="px-4 py-3">Risco</th><th className="px-4 py-3">Confiança</th><th className="px-4 py-3">Decisão</th>
                </tr>
              </thead>
              <tbody>
                {pools.map((p) => (
                  <tr key={p.id} onClick={() => setSelected(p)} tabIndex={0} role="button" aria-label={`Detalhe de ${p.pair}`}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(p) } }}
                    className={`cursor-pointer border-b border-white/5 transition hover:bg-teal-300/5 ${selected?.id === p.id ? 'bg-teal-300/10' : ''}`}>
                    <td className="px-4 py-3">
                      <p className="font-bold">{p.pair}</p>
                      <p className="text-xs text-slate-400">{p.dex} · {p.txns1h.toLocaleString('pt-PT')} tx/1h · CoinGecko MCP</p>
                    </td>
                    <td className="mono px-4 py-3">{fmtPrice(p.priceUsd)}</td>
                    <td className="mono px-4 py-3">{fmtUsd(p.liquidityUsd)}</td>
                    <td className="mono px-4 py-3">{fmtUsd(p.volume1hUsd)}</td>
                    <td className="mono px-4 py-3" style={{ color: volLiq(p) >= 1 ? '#fbbf24' : '#e6f4f1' }}>{volLiq(p).toFixed(2)}×</td>
                    <td className="mono px-4 py-3" style={{ color: p.change24hPct >= 0 ? '#2dd4bf' : '#fb7185' }}>{p.change24hPct >= 0 ? '+' : ''}{p.change24hPct.toFixed(1)}%</td>
                    <td className="px-4 py-3"><Sparkline data={p.spark} positive={p.change24hPct >= 0} /></td>
                    <td className="px-4 py-3"><RiskBar score={p.riskScore} /></td>
                    <td className="px-4 py-3"><span className="chip whitespace-nowrap" style={{ color: confidenceBadgeFor(p).color, background: confidenceBadgeFor(p).bg, borderColor: 'transparent' }}>{confidenceBadgeFor(p).label}</span></td>
                    <td className="px-4 py-3"><DecisionBadge d={p.decision} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {pools.length === 0 && <p className="px-4 py-8 text-center text-sm text-slate-400">Nenhum pool com esta decisão neste ciclo.</p>}
          </div>

          {selected && (
            <article className="glass mt-4 p-5" aria-live="polite" aria-label={`Avaliação detalhada de ${selected.pair}`}>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-extrabold">{selected.pair}</h3>
                <DecisionBadge d={selected.decision} />
                <span className="text-sm text-slate-400">Risco {selected.riskScore}/100 (metodologia DeepSignal)</span>
                <button onClick={() => setSelected(null)} className="ml-auto text-sm text-slate-400 underline hover:text-white">Fechar</button>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ['Liquidez', fmtUsd(selected.liquidityUsd)], ['Volume 1h / 24h', `${fmtUsd(selected.volume1hUsd)} / ${fmtUsd(selected.volume24hUsd)}`],
                  ['Holders', selected.holders ? selected.holders.toLocaleString('pt-PT') : 'Indisponível'], ['Concentração top-10', selected.top10Pct != null ? `${selected.top10Pct}%` : 'Indisponível'],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-white/5 p-3"><p className="text-[11px] uppercase tracking-wider text-slate-400">{k}</p><p className="mono mt-1 font-bold">{v}</p></div>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {selected.anomaly ? `${selected.anomaly.replace(/\.?$/, '.')} ` : 'Sem anomalia estrutural detectada neste ciclo. '}
                {selected.decision === 'INSUFFICIENT_EVIDENCE'
                  ? 'O agente recusa emitir conclusão: faltam dados essenciais (ver brief correspondente).'
                  : 'Decisão paper-only: nenhuma ordem, assinatura ou movimentação de fundos é executada.'}
              </p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <RiskFingerprint pool={selected} pools={data.pools} />
              </div>
            </article>
          )}
        </section>

        {/* RADAR + CONFIANÇA */}
        <section id="radar" className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="glass scroll-reveal p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-xl font-extrabold sm:text-2xl"><Radar className="text-teal-300" aria-hidden /> Market Radar</h2>
            <p className="mb-3 mt-2 text-sm text-slate-400">Oportunidades e anomalias em coordenadas polares: risco radial, decisão por cor, liquidez por tamanho.</p>
            <Suspense fallback={<p className="py-10 text-center text-sm text-slate-400">A inicializar radar 3D…</p>}><MarketRadar pools={data.pools} onSelect={(p) => { setSelected(p); document.getElementById('mercados')?.scrollIntoView({ behavior: 'smooth' }) }} /></Suspense>
          </div>
          <div className="glass scroll-reveal p-5 sm:p-6">
            <ConfidenceEngine pools={data.pools} selected={selected} onSelect={setSelected} />
          </div>
        </section>

        {/* RISCO + ALERTAS */}
        <section id="risco" className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="glass scroll-reveal p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-xl font-extrabold sm:text-2xl"><Gauge className="text-teal-300" aria-hidden /> Mapa de risco</h2>
            <p className="mb-4 mt-2 text-sm text-slate-400">Cada ponto é um pool. Canto superior esquerdo = pool fino com fluxo intenso: território de investigação, não de acusação.</p>
            <RiskMap pools={data.pools} />
          </div>
          <div className="glass scroll-reveal p-5 sm:p-6" aria-labelledby="alertas-h">
            <h2 id="alertas-h" className="flex items-center gap-2 text-xl font-extrabold sm:text-2xl"><Bell className="text-teal-300" aria-hidden /> Alertas do agente</h2>
            <ul className="mt-4 space-y-3">
              {data.alerts.map((a) => (
                <li key={a.id} className="flex gap-3 rounded-xl bg-white/5 p-3 text-sm">
                  {a.level === 'risk' ? <ShieldAlert className="mt-0.5 shrink-0 text-rose-300" size={18} aria-hidden /> : a.level === 'watch' ? <AlertTriangle className="mt-0.5 shrink-0 text-amber-300" size={18} aria-hidden /> : <CheckCircle2 className="mt-0.5 shrink-0 text-teal-300" size={18} aria-hidden />}
                  <div><p className="leading-relaxed text-slate-200">{a.text}</p><p className="mono mt-1 text-xs text-slate-500">{a.time} UTC · {a.id}</p></div>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl border border-teal-300/15 bg-teal-300/5 p-4 text-sm leading-relaxed text-slate-300">
              <p className="flex items-center gap-2 font-bold text-teal-200"><BrainCircuit size={16} aria-hidden /> Como o agente decide</p>
              <ol className="mt-2 list-decimal space-y-1 pl-5">
                <li>Snapshot CoinGecko hasheado (SHA-256) antes de analisar.</li>
                <li>Risk Gate determinístico: liquidez, vol/liq, concentração, idade.</li>
                <li>Hipótese + evidência a favor/contra; inconsistências sinalizadas.</li>
                <li>Sem dados suficientes → recusa explícita, registada.</li>
                <li>Decisões paper-only: INVESTIGATE / WATCH / AVOID. Zero fundos.</li>
              </ol>
            </div>
          </div>
        </section>

        {/* BRIEFS */}
        <section id="briefs" className="scroll-reveal mx-auto max-w-7xl px-4 py-12 sm:px-6" aria-labelledby="briefs-h">
          <h2 id="briefs-h" className="flex items-center gap-2 text-2xl font-extrabold sm:text-3xl"><BookOpenCheck className="text-teal-300" aria-hidden /> Briefs de investigação</h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">Hipóteses testáveis com evidência dos dois lados. A secção «insufficient evidence» é obrigatória — é onde o agente declara o que não sabe.</p>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {data.briefs.map((b) => (
              <article key={b.id} className="glass flex flex-col p-5">
                <div className="flex items-center gap-2"><h3 className="text-lg font-extrabold">{b.pair}</h3><DecisionBadge d={b.decision} /></div>
                <p className="mono mt-1 text-xs text-slate-500">{b.id} · evidência {b.evidenceId}</p>
                <p className="mt-3 text-sm italic leading-relaxed text-slate-200">“{b.hypothesis}”</p>
                {b.evidenceFor.length > 0 && (
                  <div className="mt-4"><p className="text-[11px] font-bold uppercase tracking-wider text-teal-300">Evidência a favor</p>
                    <ul className="mt-1 space-y-1 text-sm text-slate-300">{b.evidenceFor.map((e) => <li key={e} className="flex gap-2"><CheckCircle2 size={14} className="mt-1 shrink-0 text-teal-300" aria-hidden />{e}</li>)}</ul></div>
                )}
                <div className="mt-4"><p className="text-[11px] font-bold uppercase tracking-wider text-rose-300">Evidência contra / inconsistências</p>
                  <ul className="mt-1 space-y-1 text-sm text-slate-300">{b.evidenceAgainst.map((e) => <li key={e} className="flex gap-2"><XCircle size={14} className="mt-1 shrink-0 text-rose-300" aria-hidden />{e}</li>)}</ul></div>
                <div className="mt-4 rounded-xl border border-slate-400/20 bg-slate-400/5 p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Insufficient evidence — o que falta</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-300">{b.insufficient.map((e) => <li key={e}>{e}</li>)}</ul>
                </div>
                <p className="mt-4 border-t border-white/10 pt-3 text-sm font-semibold leading-relaxed">{b.verdict}</p>
              </article>
            ))}
          </div>
        </section>

        {/* EVIDENCE + DECISIONS */}
        <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
          <div id="evidencias" className="glass scroll-reveal p-5 sm:p-6" aria-labelledby="ev-h">
            <h2 id="ev-h" className="flex items-center gap-2 text-xl font-extrabold sm:text-2xl"><Fingerprint className="text-teal-300" aria-hidden /> Evidence Explorer</h2>
            <p className="mt-2 text-sm text-slate-400">Origem, timestamp, integridade e metodologia de cada análise. Qualquer número deste dashboard pode ser rastreado até aqui.</p>
            <div className="mt-4">
              <EvidenceExplorer evidence={data.evidence} linkedBriefs={(id) => data.briefs.filter((b) => b.evidenceId === id || data.pools.find((pp) => pp.briefId === b.id)?.ledgerRefs?.includes(id)).map((b) => `${b.pair} (${b.id.slice(-8)})`)} />
            </div>
          </div>

        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-6 sm:px-6 lg:grid-cols-2">
          <div id="decisoes" className="glass scroll-reveal p-5 sm:p-6" aria-labelledby="dec-h">
            <h2 id="dec-h" className="flex items-center gap-2 text-xl font-extrabold sm:text-2xl"><History className="text-teal-300" aria-hidden /> Histórico de decisões</h2>
            <p className="mt-2 text-sm text-slate-400">Ciclo autónomo completo: observar → hashear → avaliar → decidir ou recusar. Sem intervenção humana, sem fundos.</p>
            <ol className="relative mt-5 space-y-5 border-l border-teal-300/20 pl-6">
              {data.decisions.map((d) => (
                <li key={d.id} className="relative">
                  <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-[#040b14]" style={{ background: decisionMeta[d.decision].color }} aria-hidden />
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-bold">{d.pair}</p><DecisionBadge d={d.decision} />
                    <span className="mono text-xs text-slate-500">{d.time} UTC · {d.id} · evidência {d.evidenceId}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">{d.reason}</p>
                  <p className="mt-1 text-xs text-slate-500">Confiança: {d.confidence === 'refused' ? 'recusada — dados insuficientes' : d.confidence}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center" aria-label="Garantias de segurança">
              {[{ icon: Coins, t: '0 fundos movimentados' }, { icon: DatabaseZap, t: 'Chave só no backend' }, { icon: ShieldCheck, t: 'Paper-only, sem assinaturas' }].map(({ icon: Icon, t }) => (
                <div key={t} className="rounded-xl bg-white/5 p-3"><Icon size={18} className="mx-auto text-teal-300" aria-hidden /><p className="mt-1 text-xs font-semibold">{t}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="laboratorio" className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
          <div className="glass scroll-reveal p-5 sm:p-6">
            <PaperLab pools={data.pools} records={data.paperRecords} summary={data.paperSummary} />
          </div>
        </section>

        <section id="actividade" className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
          <div className="glass scroll-reveal p-5 sm:p-6">
            <ActivityMonitor data={data} />
          </div>
        </section>

        <footer className="border-t border-teal-300/10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-6 text-xs text-slate-400 sm:px-6">
            <p><strong className="text-slate-200">ORION DeepSignal</strong> · Powered by LumiaProAI · Dados: CoinGecko (atribuição) · Rede: Solana</p>
            <p className="ml-auto">Investigação, não aconselhamento financeiro. Scores e decisões são metodologia própria do DeepSignal. Nenhuma movimentação de fundos.</p>
          </div>
        </footer>
      </main>
    </div>
  )
}
