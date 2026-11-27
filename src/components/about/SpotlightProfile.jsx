import React, { useState } from 'react'
import SpotlightCard from '../ui/SpotlightCard'
import { portfolioData } from '../../data/portfolioData'
import styles from './SpotlightProfile.module.css'

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

/**
 * Back face of the profile card: the React Bits SpotlightCard with the standard
 * dark treatment (neutral surface, white light that follows the pointer).
 * Layout: avatar + share, name, role, chips, three numbers, two buttons.
 */
export default function SpotlightProfile() {
  const { fullName, roles, contact, profile, siteUrl } = portfolioData
  const [copied, setCopied] = useState(false)
  const stats = profile.cardStats

  // the whole card toggles on click, so its own buttons must not bubble up
  const own = (fn) => (e) => { e.stopPropagation(); fn?.(e) }

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: fullName, url: siteUrl })
      else {
        await navigator.clipboard.writeText(siteUrl)
        setCopied(true)
        setTimeout(() => setCopied(false), 1600)
      }
    } catch { /* cancelled */ }
  }

  return (
    <SpotlightCard
      theme="dark"
      spotlightColor="#ffffff"
      intensity={0.15}
      spotlightSize={240}
      softness={0.7}
      shape="circle"
      borderGlow={0.6}
      proximity={80}
      smoothing={0.3}
      grain={0}
      ambient={false}
      flare
      style={{ padding: '1.6rem', borderRadius: '26px', height: '100%' }}
    >
      <div className={styles.body}>
        <div className={styles.top}>
          <span className={styles.avatar} aria-hidden="true" />
          <button
            type="button"
            className={styles.icon}
            onClick={own(share)}
            aria-label={copied ? 'Link copied' : 'Share this portfolio'}
            title={copied ? 'Link copied' : 'Share'}
          >
            {copied
              ? <Icon><path d="M5 12.5l4.5 4.5L19 7.5" /></Icon>
              : <Icon><path d="M12 15V3" /><path d="M8 7l4-4 4 4" /><path d="M5 12v6a2 2 0 002 2h10a2 2 0 002-2v-6" /></Icon>}
          </button>
        </div>

        <h3 className={styles.name}>{fullName}</h3>
        <p className={styles.role}>{roles[0]}</p>

        <ul className={styles.chips}>
          {profile.chips.map((c) => <li key={c}>{c}</li>)}
        </ul>

        <dl className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label}>
              <dd>{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>

        <div className={styles.actions}>
          <a className={styles.primary} href={`mailto:${contact.email}`} onClick={own()}>Get in touch</a>
          <a className={styles.icon} href="/resume.pdf" target="_blank" rel="noopener noreferrer" onClick={own()} aria-label="Open résumé (PDF)" title="Résumé">
            <Icon><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5" /><path d="M10 13h6M10 17h6" /></Icon>
          </a>
        </div>
      </div>
    </SpotlightCard>
  )
}
