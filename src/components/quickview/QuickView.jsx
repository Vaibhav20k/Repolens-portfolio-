import React, { useEffect, useRef } from 'react'
import { m } from 'framer-motion'
import { portfolioData } from '../../data/portfolioData'
import styles from './QuickView.module.css'
import OrgLinks from '../about/OrgLinks'

/** One-page recruiter view: everything that matters, readable in ten seconds. */
export default function QuickView({ onClose, onExplore }) {
  const { fullName, roles, summary, education, experience, projects, achievements, skills, contact } = portfolioData
  const ref = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    ref.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [onClose])

  const top = projects.slice(0, 6)
  // the first few tools of each group, ML first
  const coreSkills = [
    ...skills.dataScienceML.slice(0, 5),
    ...skills.aiEngineering.slice(0, 2),
    ...skills.systemsWeb.slice(0, 2),
    ...skills.dataInfra.slice(0, 2),
  ]

  return (
    <m.div
      className={styles.qv}
      role="dialog"
      aria-modal="true"
      aria-labelledby="qv-name"
      tabIndex={-1}
      ref={ref}
      data-lenis-prevent
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className={styles.bar}>
        <span className={styles.tag}>02 · QUICK VIEW</span>
        <div className={styles.barRight}>
          <button type="button" className={styles.explore} onClick={onExplore}>Explore full site →</button>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close quick view">✕</button>
        </div>
      </div>

      <div className={styles.page}>
        <header className={styles.head}>
          <h2 id="qv-name" className={styles.name}>{fullName}</h2>
          <p className={styles.roles}>{roles.join(' · ')}</p>
          <p className={styles.summary}>{summary}</p>
          <div className={styles.links}>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={styles.primary}>Download résumé</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </header>

        <div className={styles.cols}>
          <section>
            <h3>Education</h3>
            {education.map((e) => (
              <div key={e.school} className={styles.item}>
                <div className={styles.itemTop}><strong>{e.degree}</strong><span>{e.years}</span></div>
                <p>{e.school}</p>
              </div>
            ))}

            <h3>Experience</h3>
            {experience.map((e) => (
              <div key={e.role + e.org} className={styles.item}>
                <div className={styles.itemTop}><strong>{e.role} · <OrgLinks exp={e} /></strong><span>{e.duration}</span></div>
                <p>{e.description}</p>
              </div>
            ))}

            <h3>Awards</h3>
            <ul className={styles.awards}>
              {achievements.map((a) => <li key={a}>{a.split(' - ')[0]}</li>)}
            </ul>
          </section>

          <section>
            <h3>Projects</h3>
            {top.map((p) => (
              <div key={p.id} className={styles.item}>
                <div className={styles.itemTop}>
                  <strong>{p.name}</strong>
                  {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer">code ↗</a>}
                </div>
                <p>{p.overview}</p>
                <p className={styles.stack}>{p.tech.slice(0, 5).join(' · ')}</p>
              </div>
            ))}

            <h3>Core skills</h3>
            <ul className={styles.chips}>
              {coreSkills.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </section>
        </div>
      </div>
    </m.div>
  )
}
