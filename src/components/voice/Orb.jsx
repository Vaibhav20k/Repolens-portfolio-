import React, { useEffect, useRef } from 'react'
import { ACCENT } from '../../theme/accent'

const c = (rgb, a) => `rgba(${rgb.join(', ')}, ${a})`

const TARGET = {
  idle: { amp: 0.05, speed: 0.5, glow: 0.25 },
  listening: { amp: 0.15, speed: 1.1, glow: 0.5 },
  thinking: { amp: 0.08, speed: 2.4, glow: 0.35 },
  speaking: { amp: 0.2, speed: 1.4, glow: 0.65 },
}

/**
 * A soft lime orb drawn with three overlapping, slowly morphing blobs. Its motion follows the voice state:
 * calm when idle, wider while listening, spinning dots while thinking, and pulsing with the spoken words
 * while speaking (`pulseRef.current` is set to 1 on each word boundary and decays by itself).
 */
export default function Orb({ state = 'idle', pulseRef, size = 260 }) {
  const canvasRef = useRef(null)
  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const cur = { amp: 0.05, speed: 0.5, glow: 0.25 }
    let t = Math.random() * 100
    let last = performance.now()
    let raf = 0
    let spin = 0
    let visible = true

    const draw = (dt) => {
      const target = TARGET[stateRef.current] || TARGET.idle
      const k = Math.min(1, dt * 4)
      cur.amp += (target.amp - cur.amp) * k
      cur.speed += (target.speed - cur.speed) * k
      cur.glow += (target.glow - cur.glow) * k
      const pulse = pulseRef?.current || 0
      if (pulseRef) pulseRef.current = Math.max(0, pulse - dt * 3.2)
      const amp = cur.amp + pulse * 0.16
      t += dt * cur.speed
      const cx = size / 2
      const cy = size / 2
      const R = size * 0.25 * (1 + pulse * 0.07)

      ctx.clearRect(0, 0, size, size)
      ctx.globalCompositeOperation = 'source-over'

      // outer glow
      const g = ctx.createRadialGradient(cx, cy, R * 0.4, cx, cy, size * 0.5)
      g.addColorStop(0, c(ACCENT.rgb, 0.2 * cur.glow + pulse * 0.1))
      g.addColorStop(1, c(ACCENT.rgb, 0))
      ctx.fillStyle = g
      ctx.fillRect(0, 0, size, size)

      for (let i = 0; i < 3; i++) {
        const n = 96
        ctx.beginPath()
        for (let p = 0; p <= n; p++) {
          const a = (p / n) * Math.PI * 2
          const wob =
            0.55 * Math.sin(3 * a + t * 1.0 + i * 1.7) +
            0.35 * Math.sin(5 * a - t * 1.3 + i * 0.9) +
            0.25 * Math.sin(2 * a + t * 0.7 - i)
          const r = R * (1 - i * 0.08) * (1 + amp * wob)
          const x = cx + Math.cos(a) * r
          const y = cy + Math.sin(a) * r
          if (p === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.closePath()
        const fg = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.3, R * 0.1, cx, cy, R * 1.15)
        // translucent, glassy layers: soft centre, faint edge, no white-hot core
        fg.addColorStop(0, c(ACCENT.pale, 0.34 - i * 0.07))
        fg.addColorStop(0.5, c(ACCENT.rgb, 0.3 - i * 0.06))
        fg.addColorStop(1, c(ACCENT.deep, 0.1))
        ctx.fillStyle = fg
        ctx.globalCompositeOperation = 'source-over'
        ctx.fill()
        ctx.lineWidth = 1.2
        ctx.strokeStyle = c(ACCENT.light, 0.34 - i * 0.09)
        ctx.stroke()
      }
      ctx.globalCompositeOperation = 'source-over'

      if (stateRef.current === 'thinking') {
        spin += dt * 2.6
        for (let d = 0; d < 7; d++) {
          const a = spin + (d / 7) * Math.PI * 2
          const rr = R * 1.42
          ctx.beginPath()
          ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 2.2 + (d % 3), 0, Math.PI * 2)
          ctx.fillStyle = c(ACCENT.light, 0.35 + 0.65 * ((d + 1) / 7))
          ctx.fill()
        }
      }
    }

    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!visible || document.hidden) return
      draw(dt)
    }

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)
    if (reduce) draw(0.016)
    else raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [size, pulseRef])

  return <canvas ref={canvasRef} style={{ width: size, height: size, display: 'block' }} aria-hidden="true" />
}
