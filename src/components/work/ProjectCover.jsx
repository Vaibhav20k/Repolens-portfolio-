import React from 'react'
import { projectCovers } from '../../data/projectCovers'
import styles from './ProjectCover.module.css'

/**
 * Clean terminal-window cover drawn as inline SVG: title bar, the command that
 * produced the number, the number itself, and up to four supporting rows.
 * Scales to any width; no image file to load.
 */
export default function ProjectCover({ project, className = '' }) {
  const spec = projectCovers[project.id]
  if (!spec) return null
  const { cmd, big, unit, rows } = spec
  const bigSize = big.length <= 4 ? 64 : big.length <= 5 ? 56 : 46

  return (
    <svg
      className={`${styles.svg} ${className}`}
      viewBox="0 0 480 300"
      role="img"
      aria-label={`${project.name}: ${big} ${unit}`}
      style={{ '--cover-accent': spec.accent }}
    >
      <rect className={styles.frame} x="0.5" y="0.5" width="479" height="299" rx="14" />

      {/* title bar */}
      <circle className={styles.dotA} cx="24" cy="20" r="5" />
      <circle className={styles.dotB} cx="42" cy="20" r="5" />
      <circle className={styles.dotC} cx="60" cy="20" r="5" />
      <text className={styles.muted} x="84" y="24" fontSize="11">~/works/{project.id}</text>
      <line className={styles.rule} x1="0" y1="40" x2="480" y2="40" />

      {/* command */}
      <text x="28" y="74" fontSize="13">
        <tspan className={styles.accent}>$ </tspan>
        <tspan className={styles.secondary}>{cmd}</tspan>
      </text>

      {/* the number */}
      <text className={styles.big} x="26" y="150" fontSize={bigSize}>{big}</text>
      <text className={styles.primary} x="28" y="178" fontSize="13">{unit}</text>

      <line className={styles.rule} x1="28" y1="200" x2="452" y2="200" />

      {/* supporting rows */}
      {rows.slice(0, 4).map(([label, value], i) => (
        <g key={label} transform={`translate(0 ${224 + i * 20})`}>
          <text className={styles.muted} x="28" y="0" fontSize="12">{label}</text>
          <text className={styles.primary} x="452" y="0" fontSize="12" textAnchor="end">{value}</text>
        </g>
      ))}
    </svg>
  )
}
