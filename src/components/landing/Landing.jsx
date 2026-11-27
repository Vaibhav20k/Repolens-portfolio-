import React, { useCallback, useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import AsciiPortrait from '../hero/AsciiPortrait'
import { portfolioData } from '../../data/portfolioData'
import styles from './Landing.module.css'

const QUESTION = "who's asking?"
const IDLE_MS = 12000
const LEAVE_MS = 420

// Words the terminal already understands; anything else is sent as a question.
const KNOWN = /^(about|projects|skills|experience|achievements|repos|tech-stack|ai-projects|help|history)$/i

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function toCommand(text) {
  const t = text.trim()
  if (KNOWN.test(t) || /^(ask|readme)\s/i.test(t)) return t
  return `ask ${t}`
}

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

// Types the question out once; the choices are on screen from the first frame.
function useTypewriter(text) {
  const [n, setN] = useState(() => (prefersReducedMotion() ? text.length : 0))
  useEffect(() => {
    if (n >= text.length) return undefined
    const id = setInterval(() => !document.hidden && setN((v) => Math.min(text.length, v + 1)), 55)
    return () => clearInterval(id)
  }, [n, text])
  return text.slice(0, n)
}

export default function Landing({ onExplore, onQuickView, onTerminal }) {
  const { fullName, name, roles, projects, education, experience, achievements, siteUrl, contact } = portfolioData
  const time = useDelhiClock()
  const typed = useTypewriter(QUESTION)

  const [value, setValue] = useState('')
  const [leaving, setLeaving] = useState(null) // { echo }
  const [hovered, setHovered] = useState(null) // 'recruiter' | 'developer'
  const [typing, setTyping] = useState(false)
  const [idle, setIdle] = useState(false)
  const inputRef = useRef(null)
  const typingTimer = useRef(0)
  const leavingRef = useRef(false)

  // wins only: competition results, not certificates or selections
  const wonList = achievements.filter((a) => /winner|top 5/i.test(a))
  const wins = wonList.map((a) => a.split(' - ')[0])
  const host = siteUrl.replace(/^https?:\/\//, '')

  const go = useCallback((echo, after) => {
    if (leavingRef.current) return
    leavingRef.current = true
    setLeaving({ echo })
    setTimeout(after, prefersReducedMotion() ? 0 : LEAVE_MS)
  }, [])

  const recruiter = useCallback(() => go('./quick-view', onQuickView), [go, onQuickView])
  const developer = useCallback(() => go('./explore', onExplore), [go, onExplore])
  const ask = useCallback((text) => {
    const q = text.trim()
    if (!q) { inputRef.current?.focus(); return }
    go(`ask ${q}`, () => onTerminal(toCommand(q)))
  }, [go, onTerminal])

  // Keyboard: R and D pick a path, "/" or any other character starts a question.
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      const k = e.key
      if (k === 'r' || k === 'R') { e.preventDefault(); recruiter() }
      else if (k === 'd' || k === 'D') { e.preventDefault(); developer() }
      else if (k === '/') { e.preventDefault(); inputRef.current?.focus() }
      else if (k.length === 1 && k !== ' ') inputRef.current?.focus() // the key lands in the field
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [recruiter, developer])

  // Idle nudge from the cat after a few quiet seconds.
  useEffect(() => {
    let id = 0
    const arm = () => {
      clearTimeout(id)
      setIdle(false)
      id = setTimeout(() => setIdle(true), IDLE_MS)
    }
    arm()
    const evs = ['pointermove', 'keydown', 'pointerdown']
    evs.forEach((ev) => window.addEventListener(ev, arm, { passive: true }))
    return () => {
      clearTimeout(id)
      evs.forEach((ev) => window.removeEventListener(ev, arm))
    }
  }, [])

  const onChange = (e) => {
    setValue(e.target.value)
    setTyping(true)
    clearTimeout(typingTimer.current)
    typingTimer.current = setTimeout(() => setTyping(false), 900)
  }
  useEffect(() => () => clearTimeout(typingTimer.current), [])

  const mood = leaving ? 'leaving' : typing ? 'typing' : hovered || (idle ? 'idle' : 'calm')
  const say = {
    calm: 'pick a path, or ask me',
    idle: "I don't bite. press R or D.",
    recruiter: 'ten seconds. promise.',
    developer: 'bring a keyboard.',
    typing: 'go on…',
    leaving: 'off you go.',
  }[mood]

  // the roaming pet says what the old static cat used to say
  useEffect(() => {
    if (mood !== 'calm') window.dispatchEvent(new CustomEvent('pet-say', { detail: say }))
  }, [mood, say])

  const chips = [`What is ${projects[0].name}?`, `What has ${name} won?`]

  return (
    <m.section
      className={styles.landing}
      data-leaving={leaving ? '' : undefined}
      aria-labelledby="landing-q"
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
    >
      <header className={styles.rail}>
        <span>{host}</span>
        <span>{contact.location.split(',')[0]} {time} IST</span>
      </header>

      <div className={styles.portrait} aria-hidden="true">
        <AsciiPortrait still play={false} />
      </div>

      <div className={styles.main}>
        <p className={styles.cmd}><span className={styles.dollar}>$</span> whoami</p>
        <p className={styles.out}>
          {fullName} <i>/</i> {roles.join(' · ')}
        </p>

        <h2 id="landing-q" className={styles.question} aria-label={QUESTION}>
          <span aria-hidden="true">{typed}</span>
          <span className={styles.caret} aria-hidden="true" />
        </h2>

        <ul className={styles.paths}>
          <li>
            <button
              type="button"
              className={styles.path}
              onClick={recruiter}
              onMouseEnter={() => setHovered('recruiter')}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered('recruiter')}
              onBlur={() => setHovered(null)}
            >
              <kbd className={styles.key}>R</kbd>
              <span className={styles.pathText}>
                <b>Recruiter</b>
                <small>Ten seconds of facts: {education[0].short}, {experience[0].org}, {wonList.length} wins, links</small>
              </span>
              <span className={styles.arrow} aria-hidden="true">→</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              className={styles.path}
              onClick={developer}
              onMouseEnter={() => setHovered('developer')}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered('developer')}
              onBlur={() => setHovered(null)}
            >
              <kbd className={styles.key}>D</kbd>
              <span className={styles.pathText}>
                <b>Developer</b>
                <small>{projects.length} projects, live repos, and the AI terminal</small>
              </span>
              <span className={styles.arrow} aria-hidden="true">→</span>
            </button>
          </li>
        </ul>

        <form
          className={styles.ask}
          onSubmit={(e) => { e.preventDefault(); ask(value) }}
        >
          <label htmlFor="landing-ask" className="sr-only">Ask {name}&apos;s AI terminal a question</label>
          <span className={styles.dollar} aria-hidden="true">$</span>
          <input
            id="landing-ask"
            ref={inputRef}
            className={styles.input}
            value={value}
            onChange={onChange}
            onKeyDown={(e) => { if (e.key === 'Escape') { setValue(''); e.currentTarget.blur() } }}
            placeholder="or ask me anything"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="send"
            maxLength={200}
          />
          <button type="submit" className={styles.send} aria-label="Ask the terminal">↵</button>
        </form>

        <div className={styles.chips}>
          {chips.map((c) => (
            <button key={c} type="button" className={styles.chip} onClick={() => ask(c)}>{c}</button>
          ))}
        </div>

        {leaving && <p className={styles.echo} aria-hidden="true"><span className={styles.dollar}>$</span> {leaving.echo}</p>}
      </div>


      <footer className={styles.facts}>
        {wins.map((w, i) => (
          <span key={w}>{i > 0 && <i aria-hidden="true">·</i>}{w}</span>
        ))}
      </footer>
    </m.section>
  )
}
