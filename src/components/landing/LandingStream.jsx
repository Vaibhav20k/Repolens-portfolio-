import React, { useCallback, useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { portfolioData } from '../../data/portfolioData'
import styles from './LandingStream.module.css'
import { ACCENT } from '../../theme/accent'

/**
 * Concept A, "Ingress": a live request stream. Packets flow into a router
 * node and out along two routes. Hovering or focusing a route steers the
 * stream to it; choosing one sends everything down it, then navigates.
 * Preview: open the site with ?landing=a. Canvas 2D, transform-free drawing.
 */
const ORANGE = ACCENT.rgb
const PAPER = [242, 238, 231]
const COUNT = 200
const TRAIL = 16
const LEAVE_MS = 520

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t))
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`
const ease = (t) => 0.5 - Math.cos(Math.PI * t) / 2

function useDelhiClock() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => !document.hidden && setTime(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function LandingStream({ onExplore, onQuickView, onTerminal }) {
  const { fullName, roles, projects, education, experience, achievements, siteUrl, contact } = portfolioData
  const time = useDelhiClock()
  const [target, setTarget] = useState(null) // 'quick' | 'explore' | null (hover / focus)
  const [leaving, setLeaving] = useState(null) // 'quick' | 'explore' | 'terminal'

  const canvasRef = useRef(null)
  const routerRef = useRef(null)
  const quickRef = useRef(null)
  const exploreRef = useRef(null)
  const stateRef = useRef({ target: null, leaving: null })
  const leavingRef = useRef(false)

  stateRef.current.target = target
  stateRef.current.leaving = leaving

  // wins only (competition results), capped so the phone footer stays short
  const wonList = achievements.filter((a) => /winner|top 5/i.test(a))
  const wins = wonList.map((a) => a.split(' - ')[0])
  const host = siteUrl.replace(/^https?:\/\//, '')

  const go = useCallback((which) => {
    if (leavingRef.current) return
    leavingRef.current = true
    setLeaving(which)
    const after = which === 'quick' ? onQuickView : which === 'explore' ? onExplore : () => onTerminal()
    setTimeout(after, prefersReducedMotion() ? 0 : LEAVE_MS)
  }, [onExplore, onQuickView, onTerminal])

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return
      const k = e.key.toLowerCase()
      if (k === 'q') go('quick')
      else if (k === 'e') go('explore')
      else if (k === 't') go('terminal')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  // ── the stream ──────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const reduce = prefersReducedMotion()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    let W = 0, H = 0, vertical = false
    let R = { x: 0, y: 0 }
    let T = [{ x: 0, y: 0 }, { x: 0, y: 0 }]
    let raf = 0, last = 0, tint = 0

    const packets = Array.from({ length: COUNT }, (_, i) => ({
      p: (i / COUNT + Math.random() * 0.02) % 1,
      v: 0.12 + Math.random() * 0.1,
      s: Math.random(),
      size: 2.6 + Math.random() * 2.6,
      route: -1,
    }))

    const measure = () => {
      // a resize can fire while the landing is leaving; the refs are already gone then
      if (!routerRef.current || !quickRef.current || !exploreRef.current) return
      const cr = canvas.getBoundingClientRect()
      W = cr.width; H = cr.height
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      vertical = W <= 720
      const rr = routerRef.current.getBoundingClientRect()
      R = { x: rr.left - cr.left + rr.width / 2, y: rr.top - cr.top + rr.height / 2 }
      ;[quickRef.current, exploreRef.current].forEach((el, i) => {
        const b = el.getBoundingClientRect()
        T[i] = vertical
          ? { x: b.left - cr.left + b.width / 2, y: b.top - cr.top }
          : { x: b.left - cr.left, y: b.top - cr.top + b.height / 2 }
      })
    }

    const ctrl = (D) => (vertical
      ? { x: R.x, y: R.y + (D.y - R.y) * 0.55 }
      : { x: R.x + (D.x - R.x) * 0.55, y: R.y })

    const pos = (pk) => {
      // sources fan in from a band around the router, so the stream reads as one flow
      const S = vertical
        ? { x: R.x + (pk.s - 0.5) * W * 0.9, y: -8 }
        : { x: -8, y: R.y + (pk.s - 0.5) * H * 0.62 }
      if (pk.p < 0.5) {
        const q = ease(pk.p / 0.5)
        return { x: S.x + (R.x - S.x) * q, y: S.y + (R.y - S.y) * q }
      }
      const q = (pk.p - 0.5) / 0.5
      const e = 1 - Math.pow(1 - q, 2)
      const D = T[pk.route < 0 ? 0 : pk.route]
      const C = ctrl(D)
      const a = (1 - e) * (1 - e), b = 2 * (1 - e) * e, c = e * e
      return { x: a * R.x + b * C.x + c * D.x, y: a * R.y + b * C.y + c * D.y }
    }

    const decide = () => {
      const { target: t, leaving: l } = stateRef.current
      const want = l === 'quick' || t === 'quick' ? 0.92 : l === 'explore' || t === 'explore' ? 0.08 : 0.5
      return Math.random() < want ? 0 : 1
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      // faint guide lines so both routes read even between packets
      ctx.lineWidth = 1
      T.forEach((D, i) => {
        const hot = stateRef.current.target === (i === 0 ? 'quick' : 'explore')
        ctx.strokeStyle = rgb(i === 0 ? PAPER : ORANGE, hot ? 0.3 : 0.12)
        const c = ctrl(D)
        ctx.beginPath(); ctx.moveTo(R.x, R.y); ctx.quadraticCurveTo(c.x, c.y, D.x, D.y); ctx.stroke()
      })
      for (const pk of packets) {
        const { x, y } = pos(pk)
        const post = pk.p >= 0.5
        const col = post
          ? (pk.route === 0 ? PAPER : ORANGE)
          : mix(ORANGE, PAPER, tint)
        // fade in at the source, fade out as it lands on a route
        const a = Math.min(1, pk.p * 8) * Math.min(1, (1 - pk.p) * 6)
        ctx.fillStyle = rgb(col, 0.3 * a)
        ctx.fillRect(x - pk.size / 2 - (vertical ? 0 : TRAIL), y - pk.size / 2 - (vertical ? TRAIL : 0), vertical ? pk.size : TRAIL, vertical ? TRAIL : pk.size)
        ctx.fillStyle = rgb(col, 0.95 * a)
        ctx.fillRect(x - pk.size / 2, y - pk.size / 2, pk.size, pk.size)
      }
    }

    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      if (document.hidden) { last = now; return }
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      const { target: t, leaving: l } = stateRef.current
      const want = l === 'quick' || t === 'quick' ? 1 : 0
      tint += (want - tint) * Math.min(1, dt * 6)
      const boost = l ? 3.2 : 1
      for (const pk of packets) {
        const before = pk.p
        pk.p += pk.v * dt * boost
        if (before < 0.5 && pk.p >= 0.5) pk.route = decide()
        if (pk.p >= 1) { pk.p = 0; pk.route = -1; pk.s = Math.random() }
      }
      draw()
    }

    measure()
    if (reduce) {
      // calm static frame: packets frozen mid-flight
      packets.forEach((pk, i) => { pk.p = (i / COUNT) * 0.98; if (pk.p >= 0.5) pk.route = i % 2 })
      draw()
    } else {
      // packets that start past the router still need a route
      packets.forEach((pk) => { if (pk.p >= 0.5) pk.route = decide() })
      raf = requestAnimationFrame(frame)
    }
    const ro = new ResizeObserver(() => { measure(); if (reduce) draw() })
    ro.observe(canvas)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])

  const status = leaving
    ? `routing → /${leaving === 'terminal' ? 'terminal' : leaving}`
    : target === 'quick' ? 'recruiter?' : target === 'explore' ? 'developer?' : 'unclassified'

  const route = (id, ref, key, label, hint) => (
    <button
      ref={ref}
      type="button"
      className={styles.route}
      data-dim={leaving && leaving !== id ? '' : undefined}
      onClick={() => go(id)}
      onMouseEnter={() => setTarget(id)}
      onMouseLeave={() => setTarget(null)}
      onFocus={() => setTarget(id)}
      onBlur={() => setTarget(null)}
    >
      <kbd className={styles.key}>{key}</kbd>
      <span className={styles.routeText}>
        <b>{label}</b>
        <small>{hint}</small>
      </span>
    </button>
  )

  return (
    <m.section
      className={styles.landing}
      aria-labelledby="stream-name"
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
    >
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

      <header className={styles.rail}>
        <span>{host}</span>
        <span>{contact.location.split(',')[0]} {time} IST</span>
      </header>

      <div className={styles.intro}>
        <p className={styles.cmd}><span className={styles.dollar}>$</span> tail -f visitors.log</p>
        <h2 id="stream-name" className={styles.name}>{fullName}</h2>
        <p className={styles.roles}>{roles.join(' · ')}</p>
      </div>

      <div className={styles.routerWrap}>
        <div ref={routerRef} className={styles.router} data-state={leaving ? 'leaving' : target || 'idle'}>
          <i className={styles.pulse} aria-hidden="true" />
          <span className={styles.routerLabel}>ROUTER</span>
          <span className={styles.status} aria-live="polite">visitor: {status}</span>
        </div>
      </div>

      <nav className={styles.routes} aria-label="Choose how to browse">
        {route('quick', quickRef, 'Q', '/quick', `10 s · ${education[0].short} · ${experience[0].org} · ${wonList.length} wins`)}
        {route('explore', exploreRef, 'E', '/explore', `${projects.length} projects · live repos · AI terminal`)}
        <button type="button" className={styles.term} onClick={() => go('terminal')}>
          <kbd className={styles.keySm}>T</kbd> or open the terminal and ask anything
        </button>
      </nav>

      <footer className={styles.facts}>
        {wins.map((w, i) => (
          <span key={w}>{i > 0 && <i aria-hidden="true">·</i>}{w}</span>
        ))}
      </footer>
    </m.section>
  )
}
