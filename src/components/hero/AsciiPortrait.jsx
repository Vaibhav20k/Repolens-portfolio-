import React, { useEffect, useRef } from 'react'
import { portrait } from '../../data/portrait'
import styles from './AsciiPortrait.module.css'
import { ACCENT } from '../../theme/accent'

/**
 * Tile portrait: every cell of the photo becomes a small square tile whose
 * size follows the brightness (bright = big near-white tile, dark = small
 * orange tile), like a halftone. At rest it is a crisp, front-facing grid
 * with a tiny bit of depth. On load the tiles start scattered in 3D and the
 * camera swings round until they line up into the face (anamorphic).
 * The mouse only tilts it gently. Click to replay. Plain 2D canvas.
 */
function decode() {
  const bin = atob(portrait.d)
  const cells = []
  for (let i = 0; i < bin.length; i++) {
    const v = bin.charCodeAt(i)
    if (v > 0) cells.push({ gx: i % portrait.w, gy: (i / portrait.w) | 0, v: v / 255, z: 0 })
  }
  return cells
}

// ember orange -> bright orange -> warm white
const STOPS = [
  [0.0, ACCENT.dark],
  [0.4, ACCENT.rgb],
  [0.72, ACCENT.light],
  [1.0, [248, 243, 236]],
]
function colorAt(t) {
  let a = STOPS[0], b = STOPS[STOPS.length - 1]
  for (let k = 0; k < STOPS.length - 1; k++) if (t >= STOPS[k][0] && t <= STOPS[k + 1][0]) { a = STOPS[k]; b = STOPS[k + 1] }
  const f = (t - a[0]) / (b[0] - a[0] || 1)
  return a[1].map((x, j) => Math.round(x + (b[1][j] - x) * f))
}
const PAL = Array.from({ length: 32 }, (_, i) => {
  const c = colorAt(i / 31)
  return {
    face: `rgb(${c})`,
    light: `rgb(${c.map((x) => Math.min(255, x + 34))})`,
    shade: `rgb(${c.map((x) => Math.round(x * 0.55))})`,
  }
})

const easeOut = (t) => 1 - Math.pow(1 - t, 3)
const REST_SPREAD = 0.1 // depth spread once assembled (tiny, only visible when tilted)

export default function AsciiPortrait({ className = '', play = true, still = false }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const replayRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    // `still` draws the assembled face once, with no intro and no tilt (used as a backdrop)
    const reduce = still || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const cells = decode()
    const W = portrait.w, H = portrait.h

    let cw = 0, ch = 0, s = 0, depth = 0, F = 0
    let raf = 0, visible = true, looping = false
    let introStart = 0
    let theta = reduce ? 0 : 1.2, phi = 0, spread = reduce ? REST_SPREAD : 1
    let targetTheta = 0, targetPhi = 0

    const shuffleDepth = () => { for (const c of cells) c.z = Math.random() * 2 - 1 }

    const resize = () => {
      const r = wrap.getBoundingClientRect()
      cw = r.width; ch = r.height
      canvas.width = Math.round(cw * dpr)
      canvas.height = Math.round(ch * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      s = Math.min(cw / W, ch / H) * 0.96
      depth = W * s * 0.7
      F = W * s * 2.6
    }

    const draw = () => {
      ctx.clearRect(0, 0, cw, ch)
      const cx = cw / 2, cy = ch / 2
      const ct = Math.cos(theta), st = Math.sin(theta)
      const cp = Math.cos(phi), sp = Math.sin(phi)
      const bevel = Math.abs(st) > 0.04

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i]
        const z = c.z * depth * spread
        // anamorphic pre-scale: far tiles are placed bigger so that, seen from the
        // front, every tile lands exactly on its grid cell
        const k = (F + z) / F
        const x = (c.gx - W / 2 + 0.5) * s * k
        const y = (c.gy - H / 2 + 0.5) * s * k
        const x1 = x * ct + z * st
        const z1 = -x * st + z * ct
        const y1 = y * cp + z1 * sp
        const z2 = -y * sp + z1 * cp
        const p = F / (F + z2)
        if (p <= 0) continue
        const X = cx + x1 * p
        const Y = cy + y1 * p
        const size = s * k * p * (0.3 + 0.64 * c.v)
        const half = size / 2
        const col = PAL[Math.min(PAL.length - 1, (c.v * PAL.length) | 0)]

        if (bevel) {
          const off = Math.min(size * 0.35, Math.abs(st) * size * 0.9)
          ctx.fillStyle = col.shade
          ctx.fillRect(X - half + (st > 0 ? -off : off), Y - half + off * 0.3, size, size)
        }
        ctx.fillStyle = col.face
        ctx.fillRect(X - half, Y - half, size, size)
        if (size > 5) {
          // soft top-left highlight gives each tile the slight 3D look
          ctx.fillStyle = col.light
          ctx.fillRect(X - half, Y - half, size * 0.55, size * 0.16)
        }
      }
    }

    const frame = (now) => {
      raf = 0
      if (!visible) { looping = false; return }
      let busy = false
      if (introStart) {
        const t = Math.max(0, Math.min(1, (now - introStart) / 2600))
        const e = easeOut(t)
        theta = 1.2 * (1 - e)
        spread = REST_SPREAD + (1 - REST_SPREAD) * (1 - e)
        phi = 0
        if (t >= 1) { introStart = 0; theta = 0; spread = REST_SPREAD }
        busy = true
      } else {
        theta += (targetTheta - theta) * 0.08
        phi += (targetPhi - phi) * 0.08
        if (Math.abs(targetTheta - theta) > 0.0005 || Math.abs(targetPhi - phi) > 0.0005) busy = true
      }
      draw()
      if (busy) raf = requestAnimationFrame(frame)
      else looping = false
    }

    const kick = () => {
      if (reduce || looping || !visible) return
      looping = true
      raf = requestAnimationFrame(frame)
    }

    const replay = () => {
      if (reduce) return
      shuffleDepth()
      spread = 1
      introStart = performance.now()
      kick()
    }

    // gentle tilt only: the face stays readable at all times
    const onWinMove = (e) => {
      if (introStart) return
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      targetTheta = nx * 0.2
      targetPhi = -ny * 0.1
      kick()
    }

    resize()
    shuffleDepth()
    spread = REST_SPREAD
    const ro = new ResizeObserver(() => { resize(); draw() })
    ro.observe(wrap)
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick() })
    io.observe(wrap)

    replayRef.current = replay
    draw()
    if (!reduce) window.addEventListener('pointermove', onWinMove, { passive: true })
    canvas.addEventListener('click', replay)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onWinMove)
      canvas.removeEventListener('click', replay)
    }
  }, [])

  // play the assemble intro each time the hero becomes visible (e.g. after the landing)
  useEffect(() => {
    if (play) {
      const id = setTimeout(() => replayRef.current?.(), 250)
      return () => clearTimeout(id)
    }
  }, [play])

  return (
    <figure ref={wrapRef} className={`${styles.wrap} ${className}`}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        role="img"
        aria-label="Portrait of Vaibhav Kandpal built from orange and white tiles"
      />
      <figcaption className={styles.caption}>click to replay</figcaption>
    </figure>
  )
}
