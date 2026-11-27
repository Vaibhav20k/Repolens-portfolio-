import React from 'react'
import { portfolioData } from '../../data/portfolioData'
import styles from './ContactDock.module.css'

export const contactLinks = () => {
  const { contact, name } = portfolioData
  const digits = contact.phone.replace(/\D/g, '')
  return {
    whatsapp: `https://wa.me/${digits}?text=${encodeURIComponent(`Hi ${name}, I saw your portfolio`)}`,
    call: `tel:+${digits}`,
    pretty: contact.phone,
  }
}

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)
export const WhatsAppIcon = () => (
  <Icon>
    <path d="M3 21l1.700-4.900A8.500 8.500 0 1 1 8 19.400z" />
    <path d="M9 9.500c.4 2.200 2.300 4.100 4.600 4.700l1.200-1.200c.2-.2.5-.2.7 0l1.400.9c.2.1.3.4.2.6-.5 1-1.500 1.500-2.600 1.300C11 15.200 8.800 13 8.200 10.400c-.2-1.100.3-2.100 1.200-2.600.2-.1.5 0 .6.2l.9 1.400c.1.2.1.5 0 .7z" />
  </Icon>
)
export const PhoneIcon = () => (
  <Icon><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></Icon>
)
const SparkIcon = () => (
  <Icon>
    <path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z" />
    <path d="M18.500 16.500l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
  </Icon>
)

/**
 * Floating buttons on the right edge of the site: ask the AI (opens the terminal in voice mode),
 * WhatsApp me and call me. Plain links, no tracking.
 */
export default function ContactDock({ onAsk }) {
  const { whatsapp, call, pretty } = contactLinks()
  return (
    <div className={styles.dock}>
      <button type="button" className={`${styles.btn} ${styles.ai}`} onClick={onAsk} aria-label="Ask my AI, with voice" title="Ask my AI">
        <SparkIcon />
        <span className={styles.dot} aria-hidden="true" />
      </button>
      <a className={styles.btn} href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp me" title="WhatsApp me">
        <WhatsAppIcon />
      </a>
      <a className={styles.btn} href={call} aria-label={`Call me on ${pretty}`} title={`Call me · ${pretty}`}>
        <PhoneIcon />
      </a>
    </div>
  )
}
