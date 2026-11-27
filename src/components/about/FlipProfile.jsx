import React, { useEffect, useRef, useState } from 'react'
import ProfileCard from '../ui/ProfileCard'
import SpotlightProfile from './SpotlightProfile'
import { portfolioData } from '../../data/portfolioData'
import styles from './FlipProfile.module.css'

const HOVER_DWELL_MS = 450 // long enough to see the card tilt and shine before it changes

/**
 * Shows the React Bits ProfileCard by default. Hovering it (after a short dwell),
 * clicking/tapping it, or pressing Enter/Space on it switches to the spotlight
 * "profile analysis" card. Moving the pointer away switches back, unless it was clicked.
 */
export default function FlipProfile() {
  const { fullName, roles, handle, contact, profile } = portfolioData
  const [hover, setHover] = useState(false)
  const [pinned, setPinned] = useState(false)
  const timer = useRef(0)
  const flipped = hover || pinned

  useEffect(() => () => clearTimeout(timer.current), [])

  const onEnter = (e) => {
    if (e.pointerType === 'touch') return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setHover(true), HOVER_DWELL_MS)
  }
  const onLeave = () => {
    clearTimeout(timer.current)
    setHover(false)
  }
  const toggle = () => { clearTimeout(timer.current); setPinned((p) => !p) }

  const status = profile.note.replace(/^Open to:\s*/i, 'Open to ')

  return (
    <div
      className={styles.wrap}
      data-flipped={flipped ? '' : undefined}
      tabIndex={0}
      role="group"
      aria-label={`${fullName} profile card. Hover, tap or press Enter to ${flipped ? 'see the card' : 'see the analysis'}.`}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle() }
      }}
    >
      <div className={styles.front} aria-hidden={flipped || undefined}>
        <ProfileCard
          name={fullName}
          title={roles[0]}
          handle={handle}
          status={status}
          contactText="Contact"
          avatarUrl="/profile-card-portrait.png"
          miniAvatarUrl="/icon-192.png"
          holo={0.8}
          glare={0.5}
          tiltStrength={12}
          parallax={8}
          radius={16}
          enableTilt
          intro
          showUserInfo
          enableMobileTilt={false}
          theme="dark"
          onContactClick={() => { window.location.href = `mailto:${contact.email}` }}
        />
      </div>
      <div className={styles.back} aria-hidden={!flipped || undefined}>
        <SpotlightProfile />
      </div>
    </div>
  )
}
