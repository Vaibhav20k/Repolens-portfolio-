import React from 'react'
import styles from './Logo.module.css'

/** The site logo (pixel face, black hood, goggles) in the top left. Clicking it goes back to the start screen. */
export default function Logo({ onClick }) {
  return (
    <button type="button" className={styles.logo} onClick={onClick} aria-label="Back to the start screen" title="Back to the start screen">
      <img src="/favicon.svg" alt="" width="46" height="46" draggable="false" />
    </button>
  )
}
