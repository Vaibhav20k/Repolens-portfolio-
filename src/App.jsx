import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, LazyMotion } from 'framer-motion'

// animation features load in their own chunk, after first paint
const loadFeatures = () => import('./motionFeatures').then((r) => r.default)
import { useTerminalState } from './hooks/useTerminalState'

import CustomCursor from './components/cursor/CustomCursor'
import Landing from './components/landing/Landing'
import Navigation from './components/nav/Navigation'
import Logo from './components/logo/Logo'
import RoamingPet from './components/pets/RoamingPet'
import ContactDock from './components/dock/ContactDock'
import Hero from './components/hero/Hero'
import About from './components/about/About'
import Work from './components/work/Work'
import Faq from './components/contact/Faq'
import Contact from './components/contact/Contact'

// Heavy, rarely-needed pieces load on demand
const TerminalHost = lazy(() => import('./components/terminal/TerminalHost'))
const QuickView = lazy(() => import('./components/quickview/QuickView'))
const Works = lazy(() => import('./components/work/Works')) // full project list: ?view=works
// Phones get the "Ingress" stream landing (A), larger screens the split-face landing.
// ?landing=a, ?landing=b (the older "who's asking?" prompt) or ?landing=split forces one.
const LandingStream = lazy(() => import('./components/landing/LandingStream'))
const LandingSplit = lazy(() => import('./components/landing/LandingSplit'))
const PHONE_QUERY = '(max-width: 720px)'
const landingOverride = () => {
  const v = new URLSearchParams(window.location.search).get('landing')
  return v === 'a' || v === 'b' || v === 'split' ? v : null
}
const landingForViewport = () => landingOverride() || (window.matchMedia(PHONE_QUERY).matches ? 'a' : 'split')

function initialView() {
  const params = new URLSearchParams(window.location.search)
  const v = params.get('view')
  if (v === 'quick') return { landing: false, quick: true }
  if (v === 'site' || v === 'works' || window.location.hash) return { landing: false, quick: false }
  return { landing: true, quick: false }
}

export default function App() {
  const terminal = useTerminalState()
  const [{ landing, quick }, setView] = useState(initialView)
  const [terminalUsed, setTerminalUsed] = useState(false)
  const [works, setWorks] = useState(() => new URLSearchParams(window.location.search).get('view') === 'works')
  const [bootQuery, setBootQuery] = useState(null) // question typed on the landing
  const [landingKind, setLandingKind] = useState(landingForViewport)
  const LandingView = landingKind === 'a' ? LandingStream : landingKind === 'split' ? LandingSplit : Landing

  // follow the viewport (rotate a phone, resize a window) unless a ?landing= override is set
  useEffect(() => {
    if (landingOverride()) return undefined
    const mq = window.matchMedia(PHONE_QUERY)
    const onChange = () => setLandingKind(mq.matches ? 'a' : 'split')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // lock page scroll while an overlay is up
  useEffect(() => {
    document.documentElement.style.overflow = landing || quick || works ? 'hidden' : ''
  }, [landing, quick, works])
  const openWorks = useCallback(() => setWorks(true), [])
  const closeWorks = useCallback(() => setWorks(false), [])

  const enterSite = useCallback(() => {
    setView({ landing: false, quick: false })
    window.scrollTo(0, 0)
  }, [])
  const openQuick = useCallback(() => setView({ landing: false, quick: true }), [])
  const closeQuick = useCallback(() => setView({ landing: false, quick: false }), [])
  const backToStart = useCallback(() => {
    terminal.closeTerminal()
    setView({ landing: true, quick: false })
  }, [terminal])

  const openTerminal = useCallback(() => {
    setTerminalUsed(true)
    terminal.openTerminal()
  }, [terminal])

  return (
    <LazyMotion features={loadFeatures} strict>
      <CustomCursor />
      <RoamingPet mode={landing ? 'free' : 'floor'} />
      {!landing && !quick && !works && (
        <ContactDock onAsk={() => { openTerminal(); setTimeout(() => window.dispatchEvent(new CustomEvent('terminal-mode', { detail: 'voice' })), 450) }} />
      )}

      <Suspense fallback={null}>
        <AnimatePresence>
          {landing && (
            <LandingView
              key="landing"
              onExplore={enterSite}
              onQuickView={openQuick}
              onTerminal={(q) => { setBootQuery(q ? { text: q } : null); enterSite(); openTerminal() }}
            />
          )}
        </AnimatePresence>
      </Suspense>

      <Suspense fallback={null}>
        <AnimatePresence>
          {quick && <QuickView key="qv" onClose={closeQuick} onExplore={closeQuick} />}
        </AnimatePresence>
      </Suspense>

      <Suspense fallback={null}>
        <AnimatePresence>
          {works && !landing && <Works key="works" onClose={closeWorks} openTerminal={openTerminal} />}
        </AnimatePresence>
      </Suspense>

      <div className="site" aria-hidden={landing || quick || works || undefined}>
        <Logo onClick={backToStart} />
        <Navigation onQuickView={openQuick} />

        <main id="main">
          <Hero openTerminal={openTerminal} play={!landing && !quick} />
          <div className="container">
            <About />
            <Work openTerminal={openTerminal} onOpenWorks={openWorks} />
            <Faq />
            <Contact />
          </div>
        </main>
      </div>

      {terminalUsed && (
        <Suspense fallback={null}>
          <TerminalHost terminal={terminal} bootQuery={bootQuery} />
        </Suspense>
      )}
    </LazyMotion>
  )
}
