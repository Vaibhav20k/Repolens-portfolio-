import React, { useState } from 'react'
import OrgLinks from './OrgLinks'
import styles from './ExperienceList.module.css'

// Sentence-level split so a paragraph reads as bullet points.
const toPoints = (text) => text.split(/(?<=[.!?])\s+(?=[A-Z])/).map((s) => s.trim()).filter(Boolean)

// Numbers (with their unit) are what a recruiter scans for: colour them.
const NUMBER = /(\d[\d,.]*\+?%?(?:\s?(?:ms|s|days?|teams|dashboards|regressions|records)\b)?)/g
function Marked({ text }) {
  return text.split(NUMBER).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))
}

/** Accordion timeline: one role open at a time, first open by default. */
export default function ExperienceList({ items }) {
  const [open, setOpen] = useState(0)

  return (
    <ol className={styles.list}>
      {items.map((exp, i) => {
        const isOpen = open === i
        const id = `exp-panel-${i}`
        const points = toPoints(exp.description)
        return (
          <li key={exp.role + exp.org} className={styles.item} data-open={isOpen ? '' : undefined}>
            <span className={styles.when}>{exp.duration}</span>
            <div className={styles.main}>
              {/* the whole row toggles; links inside it keep their own behaviour */}
              <div
                className={styles.head}
                onClick={(e) => { if (!e.target.closest('a')) setOpen(isOpen ? -1 : i) }}
              >
                <button type="button" className={styles.toggle} aria-expanded={isOpen} aria-controls={id}>
                  {exp.role}
                </button>
                <span className={styles.org}>· <OrgLinks exp={exp} /></span>
                <span className={styles.chev} aria-hidden="true" />
              </div>

              {!isOpen && points[0] && <p className={styles.teaser}>{points[0]}</p>}

              <div id={id} className={styles.panel}>
                <ul className={styles.points}>
                  {points.map((p, k) => (
                    <li key={k} style={{ '--i': k }}><Marked text={p} /></li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
