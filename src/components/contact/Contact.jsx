import React from 'react'
import { portfolioData } from '../../data/portfolioData'
import styles from './Contact.module.css'
import Blueprint from '../blueprint/Blueprint'
import { contactLinks, WhatsAppIcon, PhoneIcon } from '../dock/ContactDock'

export default function Contact() {
  const { contact, fullName } = portfolioData
  const links = contactLinks()
  const socials = [
    { label: 'GitHub', href: contact.github },
    { label: 'LinkedIn', href: contact.linkedin },
    { label: 'Instagram', href: contact.instagram },
    { label: 'Blog', href: 'https://vaibhav20k.github.io/blog/' },
  ]

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className="section-label"><b>04</b> Contact</div>
      <h2 id="contact-title" className={styles.big}>
        Let's build<br />something <span>real.</span>
      </h2>

      <a href={`mailto:${contact.email}`} className={styles.mail}>
        {contact.email}<span aria-hidden="true">↗</span>
      </a>

      <div className={styles.actions}>
        <a className={styles.action} href={links.whatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp me</a>
        <a className={styles.action} href={links.call}><PhoneIcon /> Call me <small>{links.pretty}</small></a>
      </div>

      <Blueprint tag="CARD"><div className={styles.grid}>
        <ul className={styles.socials}>
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer me">
                {s.label}<span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
        <dl className={styles.details}>
          <div><dt>Phone</dt><dd><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></dd></div>
          <div><dt>Location</dt><dd>{contact.location} · IST (UTC+5:30)</dd></div>
          <div><dt>Résumé</dt><dd><a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Download PDF ↗</a></dd></div>
        </dl>
      </div></Blueprint>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} {fullName}</span>
        <span>Built in Delhi · vaibhavos.indevs.in</span>
      </footer>
    </section>
  )
}
