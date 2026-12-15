import { useMemo, useState } from 'react'
import { CheckCircle2, ClipboardCopy, FileSearch, Fingerprint, Loader2, ShieldCheck, ShieldX } from 'lucide-react'
import { canonicalJson, sha256Hex, type EvidenceEntry } from '../lib/types'

type VerifyState = { status: 'idle' | 'checking' | 'match' | 'mismatch' | 'unavailable'; detail?: string }

export default function EvidenceExplorer({ evidence, linkedBriefs }: { evidence: EvidenceEntry[]; linkedBriefs: (id: string) => string[] }) {
  const [activeId, setActiveId] = useState(evidence[0]?.id ?? '')
  const [verify, setVerify] = useState<Record<string, VerifyState>>({})
  const [copied, setCopied] = useState('')
  const active = useMemo(() => evidence.find((e) => e.id === activeId) ?? evidence[0], [evidence, activeId])

  const runVerify = async (e: EvidenceEntry) => {
    if (e.payload === undefined) {
      setVerify((v) => ({ ...v, [e.id]: { status: 'unavailable', detail: 'Payload completo não exposto pela API (apenas preview). Verificação server-side indicada no ledger.' } }))
      return
    }
    setVerify((v) => ({ ...v, [e.id]: { status: 'checking' } }))
    try {
      const canonical = canonicalJson(e.payload)
      const hash = await sha256Hex(canonical)
      const bytes = new TextEncoder().encode(canonical).length
      setVerify((v) => ({
        ...v,
        [e.id]: hash === e.sha256
          ? { status: 'match', detail: `SHA-256 recalculado no browser coincide · ${bytes.toLocaleString('pt-PT')} bytes canónicos` }
          : { status: 'mismatch', detail: `Hash recalculado ${hash.slice(0, 16)}… ≠ registado ${e.sha256.slice(0, 16)}…` },
      }))
    } catch (err) {
      setVerify((v) => ({ ...v, [e.id]: { status: 'unavailable', detail: String(err) } }))
    }
  }

  const copy = async (text: string, id: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(id); setTimeout(() => setCopied(''), 1600) } catch { /* noop */ }
  }

  if (!active) return <p className="text-sm text-slate-400">Sem entradas de evidência neste ciclo.</p>
  const vs = verify[active.id] ?? { status: 'idle' as const }
  const briefs = linkedBriefs(active.id)

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
      <ul className="space-y-2" aria-label="Entradas do Evidence Ledger">
        {evidence.map((e) => (
          <li key={e.id}>
            <button onClick={() => setActiveId(e.id)} aria-pressed={active.id === e.id}
              className={`w-full rounded-xl border p-3 text-left transition ${active.id === e.id ? 'border-teal-300/50 bg-teal-300/10' : 'border-white/5 bg-white/5 hover:bg-white/10'}`}>
              <span className="flex items-center gap-2">
                <Fingerprint size={15} className="shrink-0 text-teal-300" aria-hidden />
                <span className="min-w-0 flex-1 truncate text-sm font-bold">{e.label}</span>
                {e.verified && <ShieldCheck size={14} className="shrink-0 text-teal-300" aria-label="Integridade registada" />}
              </span>
              <span className="mono mt-1 block truncate text-[11px] text-slate-400">{e.id} · {new Date(e.timestamp).toLocaleString('pt-PT')}</span>
              <span className="mono block truncate text-[11px] text-teal-200/70">SHA-256 {e.sha256.slice(0, 24)}…</span>
            </button>
          </li>
        ))}
      </ul>

      <article className="rounded-xl border border-teal-300/15 bg-teal-300/5 p-4" aria-live="polite" aria-label={`Detalhe da evidência ${active.id}`}>
        <h3 className="flex items-center gap-2 text-base font-extrabold"><FileSearch size={17} className="text-teal-300" aria-hidden /> {active.label}</h3>
        <dl className="mt-3 space-y-2 text-sm">
          <div><dt className="text-[11px] uppercase tracking-wider text-slate-400">Origem / endpoint</dt><dd className="mono break-all text-teal-100">{active.endpoint}</dd></div>
          <div className="grid grid-cols-2 gap-3">
            <div><dt className="text-[11px] uppercase tracking-wider text-slate-400">Timestamp (UTC)</dt><dd className="mono">{Number.isNaN(Date.parse(active.timestamp)) ? active.timestamp : new Date(active.timestamp).toISOString()}</dd></div>
            <div><dt className="text-[11px] uppercase tracking-wider text-slate-400">Transporte</dt><dd className="mono">{active.transport ?? '—'}</dd></div>
            <div><dt className="text-[11px] uppercase tracking-wider text-slate-400">Ciclo</dt><dd className="mono break-all text-xs">{active.cycleId ?? '—'}</dd></div>
            <div><dt className="text-[11px] uppercase tracking-wider text-slate-400">Payload</dt><dd className="mono">{active.payloadBytes ? `${active.payloadBytes.toLocaleString('pt-PT')} bytes` : '—'}</dd></div>
          </div>
          <div><dt className="text-[11px] uppercase tracking-wider text-slate-400">Metodologia</dt><dd className="leading-relaxed text-slate-200">{active.methodology}</dd></div>
          <div>
            <dt className="text-[11px] uppercase tracking-wider text-slate-400">SHA-256 (JSON canónico)</dt>
            <dd className="mt-1 flex items-center gap-2">
              <code className="mono min-w-0 flex-1 break-all text-xs text-teal-200">{active.sha256}</code>
              <button onClick={() => copy(active.sha256, active.id)} className="chip shrink-0 text-slate-200 hover:bg-white/10" aria-label="Copiar SHA-256">
                <ClipboardCopy size={12} aria-hidden /> {copied === active.id ? 'Copiado' : 'Copiar'}
              </button>
            </dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button onClick={() => runVerify(active)} disabled={vs.status === 'checking'}
            className="inline-flex items-center gap-2 rounded-full bg-teal-400 px-4 py-2 text-sm font-bold text-[#04211c] transition hover:bg-teal-300 disabled:opacity-60">
            {vs.status === 'checking' ? <Loader2 size={15} className="animate-spin" aria-hidden /> : <ShieldCheck size={15} aria-hidden />}
            Verificar integridade
          </button>
          {vs.status === 'match' && <p className="flex items-center gap-1 text-sm font-semibold text-teal-300"><CheckCircle2 size={15} aria-hidden /> Íntegro — {vs.detail}</p>}
          {vs.status === 'mismatch' && <p className="flex items-center gap-1 text-sm font-semibold text-rose-300"><ShieldX size={15} aria-hidden /> Divergência — {vs.detail}</p>}
          {vs.status === 'unavailable' && <p className="text-sm text-amber-300">{vs.detail}</p>}
          {vs.status === 'idle' && <p className="text-xs text-slate-400">Recalcula o hash do payload canónico neste browser e compara com o ledger.</p>}
        </div>

        {briefs.length > 0 && (
          <p className="mt-4 border-t border-white/10 pt-3 text-sm text-slate-300">
            <span className="font-bold">Briefs sustentados por esta evidência:</span> {briefs.join(' · ')}
          </p>
        )}
        <details className="mt-3">
          <summary className="cursor-pointer text-sm font-semibold text-teal-200">Pré-visualizar payload</summary>
          <pre className="mono scroll-thin mt-2 max-h-44 overflow-auto rounded-lg bg-black/40 p-3 text-[11px] leading-relaxed text-slate-300">
            {active.payload !== undefined ? JSON.stringify(active.payload, null, 1).slice(0, 2400) + '\n…' : (active.payloadPreview ?? 'Payload não incluído nesta vista.')}
          </pre>
        </details>
      </article>
    </div>
  )
}
