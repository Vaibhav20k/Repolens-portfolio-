import React, { useEffect, useMemo, useRef, useState } from 'react'
import { m } from 'framer-motion'
import ProjectCover from './ProjectCover'
import ProjectDetailsModal from './ProjectDetailsModal'
import { portfolioData } from '../../data/portfolioData'
import styles from './Works.module.css'

const TAGS = [
  { id: 'all', label: 'all' },
  { id: 'ml', label: 'ml', re: /xgboost|pytorch|gnn|scikit|neural|classif|anomaly|bayesian/i },
  { id: 'agents', label: 'agents & rag', re: /agent|llm|rag\b|langchain|langgraph|embedding/i },
  { id: 'data', label: 'data & streaming', re: /kafka|postgres|pipeline|telemetry|ingest|redis/i },
  { id: 'apps', label: 'apps', re: /react|next\.?js|mapbox|arkit|arcore|swift|dashboard/i },
]

/** Full-page, terminal-framed list of every project with its cover and key number. */
export default function Works({ onClose, openTerminal }) {
  const projects = portfolioData.projects
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('all')
  const [selected, setSelected] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && !isOpen && onClose()
    window.addEventListener('keydown', onKey)
    rootRef.current?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, isOpen])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    const re = TAGS.find((t) => t.id === tag)?.re
    return projects.filter((p) => {
      const hay = `${p.name} ${p.type} ${p.overview} ${p.tech.join(' ')} ${(p.highlights || []).join(' ')}`
      return (!re || re.test(hay)) && (!q || hay.toLowerCase().includes(q))
    })
  }, [projects, query, tag])

  const open = (p) => { setSelected(p); setIsOpen(true) }
  const knowMore = (project) => {
    setIsOpen(false)
    onClose()
    if (!openTerminal) return
    openTerminal()
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('terminal-query', { detail: `ask How does ${project.name} work?` }))
    }, 400)
  }

  return (
    <m.div
      ref={rootRef}
      tabIndex={-1}
      className={styles.page}
      role="dialog"
      aria-modal="true"
      aria-label="All projects"
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
    >
      <div className={styles.window}>
        <div className={styles.bar}>
          <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
          <span className={styles.barTitle}>portfolio terminal · ~/works</span>
          <button type="button" className={styles.back} onClick={onClose}>← back to site</button>
        </div>

        <div className={styles.inner}>
          <h1 className={styles.title}>Everything I&apos;ve built.</h1>
          <p className={styles.cmd}><span>$</span> ls -1 projects/</p>
          <p className={styles.total}>{projects.length} projects · each card carries the number that matters</p>

          <div className={styles.tools}>
            <label className={styles.grep}>
              <span aria-hidden="true">$ grep -i</span>
              <span className="sr-only">Filter projects</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="kafka, agents, pytorch…"
                autoComplete="off"
                spellCheck={false}
              />
            </label>
            <div className={styles.tags} role="group" aria-label="Filter by topic">
              {TAGS.map((t) => (
                <button key={t.id} type="button" aria-pressed={tag === t.id} onClick={() => setTag(t.id)}>{t.label}</button>
              ))}
            </div>
          </div>

          <p className={styles.count} aria-live="polite">showing {shown.length} of {projects.length}</p>

          <ul className={styles.grid}>
            {shown.map((p, i) => (
              <m.li
                key={p.id}
                className={styles.card}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(i, 6) * 0.05, ease: [0.76, 0, 0.24, 1] }}
              >
                <button type="button" className={styles.cover} onClick={() => open(p)} aria-label={`${p.name}: open details`}>
                  <ProjectCover project={p} />
                </button>
                <h2 className={styles.name}>{p.name}</h2>
                <p className={styles.type}>{p.type}</p>
                <p className={styles.overview}>{p.overview}</p>
                <ul className={styles.chips}>
                  {p.tech.slice(0, 6).map((t) => <li key={t}>{t}</li>)}
                </ul>
                <div className={styles.links}>
                  <button type="button" onClick={() => open(p)}>details</button>
                  {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer">code ↗</a>}
                  {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">live ↗</a>}
                </div>
              </m.li>
            ))}
          </ul>

          {shown.length === 0 && (
            <p className={styles.empty}>no match. try &quot;python&quot; or clear the filter.</p>
          )}
        </div>
      </div>

      <ProjectDetailsModal
        project={selected}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onKnowMoreClick={knowMore}
      />
    </m.div>
  )
}
