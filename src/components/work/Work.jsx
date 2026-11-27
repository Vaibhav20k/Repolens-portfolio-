import React, { useRef, useState } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import ProjectDetailsModal from './ProjectDetailsModal'
import ProjectCover from './ProjectCover'
import Blueprint from '../blueprint/Blueprint'
import { portfolioData } from '../../data/portfolioData'
import styles from './Work.module.css'

export default function Work({ openTerminal, onOpenWorks }) {
  const projects = portfolioData.projects
  const [selected, setSelected] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const [all, setAll] = useState(false)
  const trackRef = useRef(null)
  const featured = ['DualSentry', 'rcai', 'orbitair', 'communityos'].map((id) => projects.find((p) => p.id === id)).filter(Boolean)

  const open = (p) => { setSelected(p); setIsOpen(true) }

  const handleKnowMore = (project) => {
    setIsOpen(false)
    if (!openTerminal) return
    openTerminal()
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('terminal-query', { detail: `ask How does ${project.name} work?` }))
    }, 400)
  }

  const scrollBy = (dir) => {
    const el = trackRef.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <div className="section-label"><b>02</b> Selected work</div>
      <h2 id="work-title" className={styles.title}>Projects</h2>

      <ul className={styles.featured}>
        {featured.map((p, i) => (
          <li key={p.id}>
            <Blueprint tag="CARD" delay={i * 140}>
            <button type="button" className={styles.fcard} onClick={() => open(p)} aria-label={`${p.name}: open details`}>
              <ProjectCover project={p} />
              <span className={styles.fname}>{p.name}</span>
              <span className={styles.ftype}>{p.type}</span>
            </button>
            </Blueprint>
          </li>
        ))}
      </ul>

      <div className={styles.moreBar}>
        <button
          type="button"
          className={styles.allWork}
          onClick={() => setAll((v) => !v)}
          aria-expanded={all}
          aria-controls="all-projects"
        >
          {all ? 'Hide projects' : `View all ${projects.length} projects`} <span aria-hidden="true">{all ? '↑' : '→'}</span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {all && (
          <m.div
            id="all-projects"
            key="all"
            className={styles.carouselWrap}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className={styles.carouselHead}>
              <span>{projects.length} projects · swipe or use the arrows</span>
              <div>
                <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous projects">←</button>
                <button type="button" onClick={() => scrollBy(1)} aria-label="Next projects">→</button>
              </div>
            </div>
            <ul className={styles.carousel} ref={trackRef} aria-label="All projects">
              {projects.map((p, i) => (
                <m.li
                  key={p.id}
                  className={styles.slide}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.12 + i * 0.05, ease: [0.76, 0, 0.24, 1] }}
                >
                  <button type="button" className={styles.fcard} onClick={() => open(p)} aria-label={`${p.name}: open details`}>
                    <ProjectCover project={p} />
                    <span className={styles.fname}>{p.name}</span>
                    <span className={styles.ftype}>{p.type}</span>
                  </button>
                </m.li>
              ))}
            </ul>
            {onOpenWorks && (
              <button type="button" className={styles.textLink} onClick={onOpenWorks}>
                Open the full works page with every number <span aria-hidden="true">→</span>
              </button>
            )}
          </m.div>
        )}
      </AnimatePresence>

      <ProjectDetailsModal
        project={selected}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onKnowMoreClick={handleKnowMore}
      />
    </section>
  )
}
