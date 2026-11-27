import React, { useCallback, useEffect, useRef, useState } from 'react'
import Orb from './Orb'
import { queryCopilot } from '../../services/copilotClient'
import styles from './VoicePanel.module.css'

const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : undefined
const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window

// markdown, links and source lines sound awful when read aloud
const forSpeech = (t) =>
  t
    .replace(/\n+\s*(sources?|source):[\s\S]*$/i, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[*_`#>]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()

const chunks = (text) => text.match(/[^.!?]+[.!?]*\s*/g)?.reduce((acc, s) => {
  const last = acc[acc.length - 1]
  if (last && last.length + s.length < 200) acc[acc.length - 1] = last + s
  else acc.push(s)
  return acc
}, []) || [text]

const HEADINGS = {
  idle: 'Tap the orb and ask me anything',
  listening: 'Listening…',
  thinking: 'Thinking…',
  speaking: 'Speaking… tap to interrupt',
}

/** Voice mode for the AI terminal: speak a question, hear the answer. Needs a browser with speech recognition (Chrome, Edge, Safari). */
export default function VoicePanel() {
  const [status, setStatus] = useState('idle')
  const [heard, setHeard] = useState('')
  const [reply, setReply] = useState('')
  const [note, setNote] = useState('')
  const [typed, setTyped] = useState('')
  const statusRef = useRef('idle')
  const recRef = useRef(null)
  const pulseRef = useRef(0)
  const historyRef = useRef([])
  const aliveRef = useRef(true)

  const set = useCallback((s) => { statusRef.current = s; setStatus(s) }, [])

  const stopAll = useCallback(() => {
    try { recRef.current?.abort() } catch { /* not running */ }
    if (canSpeak) window.speechSynthesis.cancel()
  }, [])

  const speak = useCallback((text) => {
    if (!canSpeak || !text) { set('idle'); return }
    const synth = window.speechSynthesis
    synth.cancel()
    const voices = synth.getVoices()
    const voice = voices.find((v) => /en-IN/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang))
    const parts = chunks(text)
    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part)
      if (voice) u.voice = voice
      u.rate = 1.02
      u.onstart = () => { if (aliveRef.current && i === 0) set('speaking') }
      u.onboundary = () => { pulseRef.current = 1 }
      u.onend = () => { if (aliveRef.current && i === parts.length - 1) set('idle') }
      u.onerror = () => { if (aliveRef.current && i === parts.length - 1) set('idle') }
      synth.speak(u)
    })
  }, [set])

  const ask = useCallback(async (question) => {
    const q = question.trim()
    if (!q) { set('idle'); return }
    setHeard(q)
    setReply('')
    setNote('')
    set('thinking')
    try {
      const res = await queryCopilot(q, historyRef.current, [], () => {})
      if (!aliveRef.current) return
      const answer = forSpeech(res.text || '')
      historyRef.current = [...historyRef.current, { role: 'user', content: q }, { role: 'assistant', content: answer }].slice(-8)
      setReply(answer)
      speak(answer)
      if (!canSpeak) set('idle')
    } catch {
      if (aliveRef.current) { setNote('Couldn’t reach the AI. Try again.'); set('idle') }
    }
  }, [set, speak])

  const listen = useCallback(() => {
    if (!SR) return
    stopAll()
    const rec = new SR()
    rec.lang = 'en-IN'
    rec.interimResults = true
    rec.continuous = false
    let finalText = ''
    rec.onresult = (e) => {
      let interim = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i]
        if (r.isFinal) finalText += r[0].transcript
        else interim += r[0].transcript
      }
      setHeard(finalText || interim)
    }
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') setNote('Microphone is blocked. Allow it in the address bar, or type below.')
      else if (e.error === 'no-speech') setNote('I didn’t catch that. Tap the orb and try again.')
      else if (e.error !== 'aborted') setNote('Voice input stopped. Try again, or type below.')
    }
    rec.onend = () => {
      if (!aliveRef.current || statusRef.current !== 'listening') return
      if (finalText.trim()) ask(finalText)
      else set('idle')
    }
    recRef.current = rec
    setNote('')
    setHeard('')
    set('listening')
    try { rec.start() } catch { set('idle') }
  }, [ask, set, stopAll])

  const onOrb = () => {
    const s = statusRef.current
    if (s === 'speaking') { stopAll(); set('idle') }
    else if (s === 'listening') { try { recRef.current?.stop() } catch { /* ended */ } }
    else if (s === 'idle') listen()
  }

  useEffect(() => {
    aliveRef.current = true
    if (canSpeak) window.speechSynthesis.getVoices() // warm up the voice list
    return () => { aliveRef.current = false; stopAll() }
  }, [stopAll])

  const submitTyped = (e) => {
    e.preventDefault()
    const q = typed
    setTyped('')
    if (statusRef.current === 'thinking') return
    stopAll()
    ask(q)
  }

  return (
    <div className={styles.panel}>
      <button type="button" className={styles.orb} onClick={onOrb} aria-label={HEADINGS[status]} disabled={!SR && status === 'idle' ? false : false}>
        <Orb state={status} pulseRef={pulseRef} size={240} />
      </button>

      <p className={styles.heading} aria-live="polite">{HEADINGS[status]}</p>
      <p className={styles.sub}>
        {status === 'listening' || (status === 'thinking' && heard)
          ? <>“{heard || '…'}”</>
          : reply
            ? reply
            : SR
              ? 'Ask about my projects, skills or experience.'
              : 'Voice input isn’t supported in this browser. Type a question below and I’ll still read the answer out.'}
      </p>
      {note && <p className={styles.note}>{note}</p>}

      <form className={styles.form} onSubmit={submitTyped}>
        <label className="sr-only" htmlFor="voice-typed">Type a question</label>
        <input id="voice-typed" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="or type a question" autoComplete="off" spellCheck={false} />
        <button type="submit" aria-label="Ask">↵</button>
      </form>
      <p className={styles.fine}>AI can make mistakes · built by Vaibhav</p>
    </div>
  )
}
