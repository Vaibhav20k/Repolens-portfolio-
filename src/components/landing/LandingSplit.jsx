import React, { useCallback, useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import AsciiPortrait from '../hero/AsciiPortrait'
import { portfolioData } from '../../data/portfolioData'
import { ACCENT } from '../../theme/accent'
import styles from './LandingSplit.module.css'

const MIN = 26 // the seam never leaves this band, so both halves stay readable
const MAX = 74
const LEAVE_MS = 520

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Falling real tokens (project names, tools) in the accent colour; only drawn on the developer half. */
function TokenRain() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const words = [...new Set(portfolioData.projects.flatMap((p) => [p.name, ...p.tech.slice(0, 3)]))].map((w) => w.toLowerCase())
    const FS = 13, COL = 118
    let cols = [], w = 0, h = 0, raf = 0, last = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rgb = ACCENT.rgb.join(',')

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = `${FS}px 'JetBrains Mono', monospace`
      cols = Array.from({ length: Math.ceil(w / COL) }, (_, i) => ({ x: i * COL + 8, y: Math.random() * h, v: 18 + Math.random() * 34, word: words[(Math.random() * words.length) | 0] }))
    }
    const draw = (dt) => {
      ctx.clearRect(0, 0, w, h)
      for (const c of cols) {
        c.y += c.v * dt
        if (c.y - c.word.length * FS > h) { c.y = -20; c.word = words[(Math.random() * words.length) | 0]; c.v = 18 + Math.random() * 34 }
        for (let i = 0; i < c.word.length; i++) {
          const y = c.y - i * FS
          if (y < -FS || y > h + FS) continue
          ctx.fillStyle = `rgba(${rgb}, ${i === 0 ? 0.9 : Math.max(0.05, 0.42 - i * 0.05)})`
          ctx.fillText(c.word[i], c.x, y)
        }
      }
    }
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      if (!document.hidden) draw(dt)
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(canvas)
    if (reduced()) draw(0.016)
    else raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])
  return <canvas ref={ref} className={styles.rainCanvas} aria-hidden="true" />
}

/**
 * Prototype landing: the screen is split in two worlds and the portrait is split with it.
 * Dark half = developer, paper half = recruiter. The seam follows the pointer; clicking a half goes there.
 * ?landing=split opens it.
 */
export default function LandingSplit({ onExplore, onQuickView, onTerminal }) {
  const { fullName, name, roles, projects, achievements, education, experience, contact } = portfolioData
  const rootRef = useRef(null)
  const split = useRef({ cur: 50, target: 50 })
  const [leaving, setLeaving] = useState(null)
  const [value, setValue] = useState('')
  const leavingRef = useRef(false)
  const wonCount = achievements.filter((a) => /winner|top 5/i.test(a)).length

  // the seam eases towards the pointer; one rAF loop writes a single CSS variable
  useEffect(() => {
    const el = rootRef.current
    let raf = 0
    const set = (v) => el.style.setProperty('--split', `${v}%`)
    set(50)
    const tick = () => {
      const s = split.current
      s.cur += (s.target - s.cur) * 0.09
      set(s.cur)
      raf = Math.abs(s.target - s.cur) > 0.05 ? requestAnimationFrame(tick) : 0
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const onMove = (e) => {
      if (leavingRef.current) return
      const p = (e.clientX / window.innerWidth) * 100
      split.current.target = Math.max(MIN, Math.min(MAX, p))
      el.style.setProperty('--tx', `${e.clientX}px`)
      el.style.setProperty('--ty', `${e.clientY}px`)
      kick()
    }
    split.current.kick = kick
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf) }
  }, [])

  const go = useCallback((side, after) => {
    if (leavingRef.current) return
    leavingRef.current = true
    setLeaving(side)
    // the chosen half sweeps across the whole screen
    split.current.target = side === 'dev' ? 100 : 0
    split.current.kick?.()
    setTimeout(after, reduced() ? 0 : LEAVE_MS)
  }, [])
  const developer = useCallback(() => go('dev', onExplore), [go, onExplore])
  const recruiter = useCallback(() => go('rec', onQuickView), [go, onQuickView])
  const ask = (text) => { const q = text.trim(); if (q) go('dev', () => onTerminal(`ask ${q}`)) }

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target?.tagName === 'INPUT') return
      if (e.key === 'r' || e.key === 'R') recruiter()
      else if (e.key === 'd' || e.key === 'D') developer()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [developer, recruiter])

  return (
    <m.section ref={rootRef} className={styles.root} data-leaving={leaving || undefined} aria-label="Choose how to read this portfolio" exit={{ opacity: 0, transition: { duration: 0.25 } }}>
      {/* the two worlds */}
      <div className={styles.dev}><TokenRain /></div>
      <div className={styles.rec} />

      {/* one face, cut by the seam: tiles on the dark side, ink on the paper side */}
      <div className={`${styles.face} ${styles.faceDev}`} aria-hidden="true"><AsciiPortrait still play={false} /></div>
      <div className={`${styles.face} ${styles.faceRec}`} aria-hidden="true"><AsciiPortrait still play={false} /></div>
      <div className={styles.seam} aria-hidden="true" />

      <header className={styles.rail}>
        <span>{fullName.toLowerCase().replace(' ', '.')}</span>
        <span>{contact.location.split(',')[0]}</span>
      </header>

      <div className={styles.head}>
        <h2 className={styles.title} aria-label="Who's asking?"><span aria-hidden="true">who&rsquo;s asking?</span></h2>
        <p className={styles.hint}>pick a side</p>
      </div>

      <button type="button" className={`${styles.half} ${styles.halfDev}`} onClick={developer}>
        <kbd>D</kbd>
        <span className={styles.label}>01 · Developer</span>
        <b>{projects.length} projects. Live repos. An AI terminal.</b>
        <span className={styles.go}>Enter as developer <i aria-hidden="true">→</i></span>
      </button>
      <button type="button" className={`${styles.half} ${styles.halfRec}`} onClick={recruiter}>
        <kbd>R</kbd>
        <span className={styles.label}>02 · Recruiter</span>
        <b>{education[0].short} · {experience[0].org} · {wonCount} wins. Ten seconds.</b>
        <span className={styles.go}>Enter as recruiter <i aria-hidden="true">→</i></span>
      </button>

      <form className={styles.ask} onSubmit={(e) => { e.preventDefault(); ask(value) }}>
        <label htmlFor="split-ask" className="sr-only">Ask {name}&apos;s AI terminal a question</label>
        <span aria-hidden="true">$</span>
        <input id="split-ask" value={value} onChange={(e) => setValue(e.target.value)} placeholder="or ask me anything" autoComplete="off" spellCheck={false} maxLength={200} />
        <button type="submit" aria-label="Ask the terminal">↵</button>
      </form>

      <footer className={styles.foot}>{roles.join(' · ')}</footer>
    </m.section>
  )
}
