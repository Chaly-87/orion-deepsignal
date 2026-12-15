import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/** Rede de partículas subtil (nós = pools, linhas = correlações). Fallback CSS se WebGL falhar. */
export default function Hero3D() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    let renderer: THREE.WebGLRenderer | null = null
    let raf = 0
    let disposed = false
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(55, host.clientWidth / Math.max(host.clientHeight, 1), 0.1, 100)
      camera.position.z = 9
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
      renderer.setSize(host.clientWidth, host.clientHeight)
      host.appendChild(renderer.domElement)

      const N = window.innerWidth < 640 ? 90 : 170
      const pos = new Float32Array(N * 3)
      const pts: THREE.Vector3[] = []
      for (let i = 0; i < N; i++) {
        const v = new THREE.Vector3((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 5)
        pts.push(v)
        pos.set([v.x, v.y, v.z], i * 3)
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const points = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x2dd4bf, size: 0.07, transparent: true, opacity: 0.85 }))
      scene.add(points)

      const linePos: number[] = []
      for (let i = 0; i < N; i++)
        for (let j = i + 1; j < N; j++)
          if (pts[i].distanceTo(pts[j]) < 2.1) linePos.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z)
      const lineGeo = new THREE.BufferGeometry()
      lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePos), 3))
      const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16 }))
      scene.add(lines)

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.05, 1),
        new THREE.MeshStandardMaterial({ color: 0x0a2e2e, emissive: 0x2dd4bf, emissiveIntensity: 0.16, flatShading: true, roughness: 0.28, metalness: 0.75 }),
      )
      core.position.set(3.4, 0.4, 0)
      scene.add(core)
      const coreWire = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.32, 1),
        new THREE.MeshBasicMaterial({ color: 0x2dd4bf, wireframe: true, transparent: true, opacity: 0.35 }),
      )
      coreWire.position.copy(core.position)
      scene.add(coreWire)
      scene.add(new THREE.AmbientLight(0x88ccff, 0.7))
      const key = new THREE.PointLight(0x2dd4bf, 30, 30)
      key.position.set(5, 3, 4)
      scene.add(key)

      let mx = 0
      const onMove = (e: PointerEvent) => { mx = (e.clientX / window.innerWidth - 0.5) * 0.6 }
      window.addEventListener('pointermove', onMove)
      const onResize = () => {
        if (!renderer) return
        camera.aspect = host.clientWidth / Math.max(host.clientHeight, 1)
        camera.updateProjectionMatrix()
        renderer.setSize(host.clientWidth, host.clientHeight)
      }
      window.addEventListener('resize', onResize)

      const clock = new THREE.Clock()
      const tick = () => {
        if (disposed || !renderer) return
        const t = clock.getElapsedTime()
        points.rotation.y = t * 0.03 + mx
        lines.rotation.y = t * 0.03 + mx
        core.rotation.y = t * 0.25
        core.rotation.x = Math.sin(t * 0.4) * 0.25
        core.position.y = 0.4 + Math.sin(t * 0.8) * 0.18
        coreWire.rotation.y = -t * 0.16
        coreWire.rotation.z = t * 0.07
        coreWire.position.y = core.position.y
        key.intensity = 26 + Math.sin(t * 1.4) * 7
        renderer.render(scene, camera)
        raf = requestAnimationFrame(tick)
      }
      if (reduced) { renderer.render(scene, camera) } else { tick() }

      return () => {
        disposed = true
        cancelAnimationFrame(raf)
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('resize', onResize)
        geo.dispose(); lineGeo.dispose(); core.geometry.dispose(); coreWire.geometry.dispose()
        ;(points.material as THREE.Material).dispose(); (lines.material as THREE.Material).dispose(); (core.material as THREE.Material).dispose(); (coreWire.material as THREE.Material).dispose()
        renderer?.dispose()
        renderer?.domElement.remove()
      }
    } catch {
      host.dataset.webgl = 'fallback'
      return () => { disposed = true; cancelAnimationFrame(raf); renderer?.dispose() }
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 overflow-hidden"
      style={{ background: 'radial-gradient(900px 420px at 78% 20%, rgba(45,212,191,.20), transparent 60%), radial-gradient(700px 380px at 12% 85%, rgba(56,189,248,.14), transparent 60%), linear-gradient(160deg,#06182b,#040b14 70%)' }} />
  )
}
