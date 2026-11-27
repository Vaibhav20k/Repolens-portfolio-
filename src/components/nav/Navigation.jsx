import React, { useEffect, useState } from 'react'
import { portfolioData } from '../../data/portfolioData'
import styles from './Navigation.module.css'
import { contactLinks, WhatsAppIcon, PhoneIcon } from '../dock/ContactDock'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

export default function Navigation({ onQuickView }) {
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { email } = portfolioData.contact
  const links = contactLinks()

  useEffect(() => {
    const ids = ['hero', 'about', 'work', 'faq', 'contact']
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`${styles.bar} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#hero" onClick={(e) => go(e, 'hero')} className={styles.brand} aria-label="Vaibhav Kandpal, back to top">
        <span>VK</span>
      </a>

      <a href={`mailto:${email}`} className={styles.email}>{email}</a>

      <nav aria-label="Main" className={`${styles.links} ${open ? styles.open : ''}`}>
        {LINKS.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={(e) => go(e, l.id)}
            className={active === l.id ? styles.active : undefined}
            aria-current={active === l.id ? 'true' : undefined}
          >
            {l.label}
          </a>
        ))}
        <a href="https://vaibhav20k.github.io/blog/" target="_blank" rel="noopener noreferrer">Blog</a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Résumé</a>
        <a className={styles.iconLink} href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp me" title="WhatsApp me"><WhatsAppIcon /></a>
        <a className={styles.iconLink} href={links.call} aria-label="Call me" title="Call me"><PhoneIcon /></a>
        <button type="button" className={styles.quick} onClick={() => { setOpen(false); onQuickView() }}>
          Quick view
        </button>
      </nav>

      <button
        type="button"
        className={styles.burger}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span />
      </button>
    </header>
  )
}
