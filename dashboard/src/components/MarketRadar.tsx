import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { confidenceBadgeFor, confidenceOf, decisionMeta, fmtUsd, volLiq, type Pool } from '../lib/types'

/**
 * Market Radar (Three.js): raio = risco, ângulo = identidade do pool,
 * tamanho = liquidez, cor = decisão. Varredura rotativa com rasto.
 *
 * Interacções (Directiva 026 P5):
 *  - Rato: hover destaca, clique selecciona.
 *  - Toque: tap num blip selecciona (alvos de toque ampliados); arrastar
 *    desloca a vista (pan); pinch com dois dedos faz zoom; botões +/−/reset
 *    para acessibilidade. Lista ordenada acessível como alternativa completa.
 */
export default function MarketRadar({ pools, onSelect }: { pools: Pool[]; onSelect: (p: Pool) => void }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [focus, setFocus] = useState<Pool | null>(null)
  const [webglOk, setWebglOk] = useState(true)
  const [zoomLabel, setZoomLabel] = useState(100)
  const stateRef = useRef<{ focus: Pool | null; zoom: (f: number) => void; reset: () => void }>({ focus: null, zoom: () => {}, reset: () => {} })
  stateRef.current.focus = focus

  const sorted = useMemo(() => [...pools].sort((a, b) => b.riskScore - a.riskScore), [pools])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let renderer: THREE.WebGLRenderer | null = null
    let raf = 0
    let disposed = false
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const size = Math.max(260, Math.min(host.clientWidth || 420, 520))
      const scene = new THREE.Scene()
      const world = new THREE.Group() // pan aplicado aqui
      scene.add(world)
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
      camera.position.set(0, 0, 11)
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
      renderer.setSize(size, size)
      host.appendChild(renderer.domElement)
      const canvas = renderer.domElement
      canvas.style.maxWidth = '100%'
      canvas.style.height = 'auto'
      canvas.style.touchAction = 'none' // gestos tratados aqui (tap/pan/pinch)
      canvas.setAttribute('data-testid', 'market-radar-canvas')

      // anéis de risco
      const ringMat = new THREE.LineBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.22 })
      for (const r of [1.2, 2.4, 3.6, 4.8]) {
        const pts = Array.from({ length: 72 }, (_, i) => {
          const a = (i / 72) * Math.PI * 2
          return new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0)
        })
        world.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), ringMat))
      }
      const axisGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-4.8, 0, 0), new THREE.Vector3(4.8, 0, 0),
        new THREE.Vector3(0, -4.8, 0), new THREE.Vector3(0, 4.8, 0),
      ])
      world.add(new THREE.LineSegments(axisGeo, ringMat))

      // varredura
      const sweep = new THREE.Mesh(
        new THREE.CircleGeometry(4.8, 32, 0, 0.55),
        new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.13, side: THREE.DoubleSide }),
      )
      world.add(sweep)

      // blips + alvos de toque invisíveis ampliados (mín. ~44px em ecrã)
      const blips: THREE.Mesh[] = []
      const hitMeshes: THREE.Mesh[] = []
      const liqMax = Math.max(...pools.map((p) => Math.log10(Math.max(p.liquidityUsd, 1))))
      const liqMin = Math.min(...pools.map((p) => Math.log10(Math.max(p.liquidityUsd, 1))))
      pools.forEach((p, i) => {
        const angle = (i / Math.max(pools.length, 1)) * Math.PI * 2 + (p.riskScore % 7) * 0.06
        const radius = 0.7 + (p.riskScore / 100) * 3.9
        const t = liqMax === liqMin ? 0.5 : (Math.log10(Math.max(p.liquidityUsd, 1)) - liqMin) / (liqMax - liqMin)
        const s = 0.09 + t * 0.16
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(s, 20, 20),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(decisionMeta[p.decision].color) }),
        )
        mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
        mesh.userData.pool = p
        world.add(mesh)
        blips.push(mesh)
        const hit = new THREE.Mesh(
          new THREE.SphereGeometry(Math.max(s * 2.4, 0.34), 10, 10),
          new THREE.MeshBasicMaterial({ visible: false }),
        )
        hit.position.copy(mesh.position)
        hit.userData.pool = p
        world.add(hit)
        hitMeshes.push(hit)
      })

      // anel de selecção
      const selRing = new THREE.Mesh(
        new THREE.RingGeometry(0.34, 0.42, 32),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, side: THREE.DoubleSide }),
      )
      selRing.visible = false
      world.add(selRing)

      const ray = new THREE.Raycaster()
      const pointer = new THREE.Vector2()
      const pickAt = (clientX: number, clientY: number): Pool | null => {
        if (!renderer) return null
        const rect = canvas.getBoundingClientRect()
        pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1
        pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1
        ray.setFromCamera(pointer, camera)
        const hit = ray.intersectObjects(hitMeshes)[0]
        return hit ? (hit.object.userData.pool as Pool) : null
      }

      const renderOnce = () => { if (renderer && !disposed) renderer.render(scene, camera) }
      const applyZoom = (factor: number) => {
        camera.position.z = Math.max(6, Math.min(17, camera.position.z * factor))
        setZoomLabel(Math.round((11 / camera.position.z) * 100))
        renderOnce()
      }
      const resetView = () => {
        camera.position.z = 11
        world.position.set(0, 0, 0)
        setZoomLabel(100)
        renderOnce()
      }
      stateRef.current.zoom = applyZoom
      stateRef.current.reset = resetView

      // --- Gestos: tap (selecciona), arrastar (pan), pinch (zoom) ---
      const active = new Map<number, { x: number; y: number }>()
      let downAt = 0
      let downPos = { x: 0, y: 0 }
      let lastPos = { x: 0, y: 0 }
      let moved = 0
      let pinchDist = 0

      const onPointerDown = (ev: PointerEvent) => {
        try { canvas.setPointerCapture(ev.pointerId) } catch { /* ponteiro sintético/inactivo */ }
        active.set(ev.pointerId, { x: ev.clientX, y: ev.clientY })
        if (active.size === 1) {
          downAt = performance.now()
          downPos = { x: ev.clientX, y: ev.clientY }
          lastPos = { x: ev.clientX, y: ev.clientY }
          moved = 0
          const p = pickAt(ev.clientX, ev.clientY)
          if (p) setFocus(p) // feedback imediato ao toque
        } else if (active.size === 2) {
          const [a, b] = [...active.values()]
          pinchDist = Math.hypot(a.x - b.x, a.y - b.y)
        }
      }
      const onPointerMove = (ev: PointerEvent) => {
        if (ev.pointerType === 'mouse' && active.size === 0) {
          setFocus(pickAt(ev.clientX, ev.clientY))
          return
        }
        if (!active.has(ev.pointerId)) return
        active.set(ev.pointerId, { x: ev.clientX, y: ev.clientY })
        if (active.size === 2) {
          const [a, b] = [...active.values()]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (pinchDist > 0 && d > 0) applyZoom(pinchDist / d)
          pinchDist = d
          moved = 999 // pinch nunca é tap
          return
        }
        const dx = ev.clientX - lastPos.x
        const dy = ev.clientY - lastPos.y
        lastPos = { x: ev.clientX, y: ev.clientY }
        moved = Math.max(moved, Math.hypot(ev.clientX - downPos.x, ev.clientY - downPos.y))
        if (moved > 8) {
          // pan: converte px → unidades do mundo à distância actual da câmara
          const rect = canvas.getBoundingClientRect()
          const worldPerPx = (2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360)) / rect.height
          world.position.x = Math.max(-3, Math.min(3, world.position.x + dx * worldPerPx))
          world.position.y = Math.max(-3, Math.min(3, world.position.y - dy * worldPerPx))
          renderOnce()
        }
      }
      const endPointer = (ev: PointerEvent, cancelled: boolean) => {
        const wasActive = active.delete(ev.pointerId)
        if (!wasActive) return
        if (active.size < 2) pinchDist = 0
        if (!cancelled && active.size === 0) {
          const isTap = moved <= 8 && performance.now() - downAt < 500
          if (isTap) {
            const p = pickAt(ev.clientX, ev.clientY)
            if (p) { setFocus(p); onSelect(p) }
          }
        }
      }
      const onPointerUp = (ev: PointerEvent) => endPointer(ev, false)
      const onPointerCancel = (ev: PointerEvent) => endPointer(ev, true)
      const onWheel = (ev: WheelEvent) => { ev.preventDefault(); applyZoom(ev.deltaY > 0 ? 1.1 : 0.9) }

      canvas.addEventListener('pointerdown', onPointerDown)
      canvas.addEventListener('pointermove', onPointerMove)
      canvas.addEventListener('pointerup', onPointerUp)
      canvas.addEventListener('pointercancel', onPointerCancel)
      canvas.addEventListener('wheel', onWheel, { passive: false })

      // posições dos blips em px CSS (testes/acessibilidade)
      const publishBlips = () => {
        const rect = canvas.getBoundingClientRect()
        const v = new THREE.Vector3()
        const out = blips.map((b) => {
          b.getWorldPosition(v); v.project(camera)
          return { id: (b.userData.pool as Pool).id, x: ((v.x + 1) / 2) * rect.width, y: ((1 - v.y) / 2) * rect.height }
        })
        canvas.dataset.blips = JSON.stringify(out)
      }

      const clock = new THREE.Clock()
      const tick = () => {
        if (disposed || !renderer) return
        const t = clock.getElapsedTime()
        sweep.rotation.z = -t * 0.7
        blips.forEach((b, i) => {
          const p = b.userData.pool as Pool
          const isFocus = stateRef.current.focus?.id === p.id
          b.scale.setScalar(isFocus ? 1.7 : 1 + Math.sin(t * 2 + i) * 0.12)
          if (isFocus) { selRing.visible = true; selRing.position.copy(b.position) }
        })
        if (!stateRef.current.focus) selRing.visible = false
        renderer.render(scene, camera)
        publishBlips()
        raf = requestAnimationFrame(tick)
      }
      if (reduced) { renderer.render(scene, camera); publishBlips() }
      else tick()

      return () => {
        disposed = true
        cancelAnimationFrame(raf)
        canvas.removeEventListener('pointerdown', onPointerDown)
        canvas.removeEventListener('pointermove', onPointerMove)
        canvas.removeEventListener('pointerup', onPointerUp)
        canvas.removeEventListener('pointercancel', onPointerCancel)
        canvas.removeEventListener('wheel', onWheel)
        blips.forEach((b) => { b.geometry.dispose(); (b.material as THREE.Material).dispose() })
        hitMeshes.forEach((b) => { b.geometry.dispose(); (b.material as THREE.Material).dispose() })
        sweep.geometry.dispose(); (sweep.material as THREE.Material).dispose()
        renderer?.dispose(); renderer?.domElement.remove()
      }
    } catch {
      setWebglOk(false)
      return () => { disposed = true; cancelAnimationFrame(raf); renderer?.dispose() }
    }
  }, [pools, onSelect])

  const badge = focus ? confidenceBadgeFor(focus) : null

  return (
    <div>
      <div className="grid items-center gap-4 sm:grid-cols-[auto_1fr]">
        <div>
          <div ref={hostRef} className="mx-auto aspect-square w-full max-w-[460px]" role="img" aria-label="Radar de mercado interactivo: toque num blip para seleccionar o pool, arraste para deslocar, pinch para zoom. Distância ao centro é risco, cor é decisão, tamanho é liquidez" />
          <div className="mt-2 flex items-center justify-center gap-2" role="group" aria-label="Controlos do radar">
            <button type="button" onClick={() => stateRef.current.zoom(0.8)} aria-label="Aproximar radar" className="min-h-11 min-w-11 rounded-lg border border-teal-300/25 bg-teal-300/5 px-3 text-lg font-bold hover:bg-teal-300/15">+</button>
            <span className="mono text-xs text-slate-400" aria-live="polite">{zoomLabel}%</span>
            <button type="button" onClick={() => stateRef.current.zoom(1.25)} aria-label="Afastar radar" className="min-h-11 min-w-11 rounded-lg border border-teal-300/25 bg-teal-300/5 px-3 text-lg font-bold hover:bg-teal-300/15">−</button>
            <button type="button" onClick={() => stateRef.current.reset()} aria-label="Repor vista do radar" className="min-h-11 rounded-lg border border-teal-300/25 bg-teal-300/5 px-3 text-sm font-semibold hover:bg-teal-300/15">Repor</button>
          </div>
        </div>
        <div className="min-w-0">
          <div className="min-h-24 rounded-xl border border-teal-300/15 bg-teal-300/5 p-4" aria-live="polite" data-testid="radar-focus">
            {focus ? (
              <>
                <p className="font-extrabold">{focus.pair} <span className="chip ml-1" style={{ color: decisionMeta[focus.decision].color, background: decisionMeta[focus.decision].bg, borderColor: 'transparent' }}>{decisionMeta[focus.decision].label}</span></p>
                <p className="mt-1 text-sm text-slate-300">Risco {focus.riskScore}/100 · liquidez {fmtUsd(focus.liquidityUsd)} · vol/liq {volLiq(focus).toFixed(2)}×</p>
                <p className="mt-1 text-sm"><span className="chip" style={{ color: badge!.color, background: badge!.bg, borderColor: 'transparent' }}>{badge!.label}</span></p>
                <p className="mt-1 text-xs text-slate-400">Toque/clique no blip para abrir o detalhe e o Risk Fingerprint. Arraste para deslocar · pinch ou roda para zoom.</p>
              </>
            ) : (
              <p className="text-sm leading-relaxed text-slate-300">
                <strong>Como ler:</strong> distância ao centro = risco (periferia = crítico) · tamanho = liquidez · cor = decisão do Risk Gate.
                {webglOk ? ' Toque num blip para seleccionar; arraste para deslocar e faça pinch para zoom.' : ' WebGL indisponível — use a lista ordenada.'}
              </p>
            )}
          </div>
          <ol className="scroll-thin mt-3 max-h-44 space-y-1 overflow-y-auto pr-1" aria-label="Pools por risco descendente">
            {sorted.map((p) => (
              <li key={p.id}>
                <button onClick={() => { setFocus(p); onSelect(p) }} aria-pressed={focus?.id === p.id} className={`flex min-h-11 w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm hover:bg-white/5 ${focus?.id === p.id ? 'bg-teal-300/10' : ''}`}>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: decisionMeta[p.decision].color }} aria-hidden />
                  <span className="min-w-0 flex-1 truncate font-semibold">{p.pair}</span>
                  <span className="mono text-xs text-slate-400">risco {p.riskScore}</span>
                  <span className="mono text-xs" style={{ color: confidenceBadgeFor(p).color }}>{Math.round(confidenceOf(p) * 100)}%</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
