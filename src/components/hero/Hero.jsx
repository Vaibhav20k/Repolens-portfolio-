import React from 'react'
import { m } from 'framer-motion'
import AsciiPortrait from './AsciiPortrait'
import { portfolioData } from '../../data/portfolioData'
import styles from './Hero.module.css'

const ease = [0.76, 0, 0.24, 1]
export default function Hero({ openTerminal, play = true }) {
  const rise = (d = 0) => ({
    initial: { y: 24, opacity: 0 },
    animate: play ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 },
    transition: { duration: 0.8, ease, delay: play ? d : 0 },
  })

  const { fullName, roles, heroLine, achievements } = portfolioData
  const [first, last] = fullName.split(' ')

  const scrollToWork = (e) => {
    e.preventDefault()
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <m.p className={styles.hello} {...rise(0.05)}>Hello! I'm</m.p>

          <h1 id="hero-title" className={styles.name}>
            <span className={styles.mask}><m.span {...rise(0.12)} className={styles.line}>{first}</m.span></span>
            <span className={styles.mask}><m.span {...rise(0.2)} className={styles.line}>{last}</m.span></span>
          </h1>

          <m.ul className={styles.roles} {...rise(0.3)} aria-label="Roles">
            {roles.map((r, i) => (
              <li key={r} className={i === 0 ? styles.roleAccent : undefined}>{r}</li>
            ))}
          </m.ul>

          <m.p className={styles.line2} {...rise(0.38)}>{heroLine}</m.p>

          <m.div className={styles.ctas} {...rise(0.46)}>
            <a href="#work" onClick={scrollToWork} className="btn btn-primary">See my work</a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Résumé</a>
            <button type="button" onClick={openTerminal} className="btn btn-term">&gt;_ ask me anything</button>
          </m.div>
        </div>

        <m.div
          className={styles.portrait}
          initial={{ opacity: 0 }}
          animate={{ opacity: play ? 1 : 0 }}
          transition={{ duration: 0.6, delay: play ? 0.15 : 0 }}
        >
          <AsciiPortrait play={play} />
        </m.div>
      </div>

      {/* achievements tape */}
      <div className={styles.tape} aria-label="Highlights">
        <div className={styles.tapeTrack}>
          {[...achievements, ...achievements].map((a, i) => (
            <span key={i} aria-hidden={i >= achievements.length || undefined}>
              <i />{a.split(' - ')[0]}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
