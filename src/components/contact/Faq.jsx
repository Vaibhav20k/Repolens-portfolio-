import React from 'react'
import { portfolioData } from '../../data/portfolioData'
import styles from './Contact.module.css'

/** Visible FAQ: plain answers that search engines and AI assistants can quote. */
export default function Faq() {
  return (
    <section id="faq" className={styles.faq} aria-labelledby="faq-title">
      <div className="section-label"><b>03</b> FAQ</div>
      <h2 id="faq-title" className={styles.faqTitle}>Quick answers</h2>
      <div className={styles.faqList}>
        {portfolioData.faq.map((f, i) => (
          <details key={f.q} className={styles.faqItem} open={i === 0}>
            <summary>
              <h3>{f.q}</h3>
              <span aria-hidden="true">+</span>
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
