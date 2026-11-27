import React from 'react'
import { m } from 'framer-motion'
import { portfolioData } from '../../data/portfolioData'
import styles from './About.module.css'
import OrgLinks from './OrgLinks'
import ExperienceList from './ExperienceList'
import FlipProfile from './FlipProfile'
import SkillCards from './SkillCards'
import Blueprint from '../blueprint/Blueprint'

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
}

export default function About() {
  const { about, achievements, experience, education, contact } = portfolioData

  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className="section-label"><b>01</b> About</div>

      <Blueprint tag="H2">
        <h2 id="about-title" className={styles.statement}>{about.heading}</h2>
      </Blueprint>

      <div className={styles.intro}>
        <div className={styles.introText}>
          <m.p className={styles.body} {...reveal}>{about.paragraph}</m.p>
          <m.dl className={styles.facts} {...reveal}>
            <div><dt>Based in</dt><dd>{contact.location}</dd></div>
            <div><dt>Studying</dt><dd>{education[0].degree}, {education[0].short} ({education[0].years.replace(' — ', '–')})</dd></div>
            <div><dt>Latest role</dt><dd>{experience[0].role} at <OrgLinks exp={experience[0]} /></dd></div>
          </m.dl>
        </div>
        <div className={styles.cardWrap}>
          <Blueprint tag="CARD" delay={150}><FlipProfile /></Blueprint>
        </div>
      </div>

      {/* Experience */}
      <div className={styles.block}>
        <h3 className={styles.blockTitle}>Experience <span className={styles.hint}>click a role to open it</span></h3>
        <Blueprint tag="LIST"><ExperienceList items={experience} /></Blueprint>
      </div>

      {/* Milestones */}
      <div className={styles.block}>
        <h3 className={styles.blockTitle}>Milestones</h3>
        <Blueprint tag="LIST"><ol className={styles.rows}>
          {achievements.map((a, i) => {
            const [title, ...rest] = a.split(' - ')
            return (
              <m.li key={i} className={styles.row} {...reveal}>
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <div className={styles.role}>{title}</div>
                  {rest.length > 0 && <p className={styles.desc}>{rest.join(' - ')}</p>}
                </div>
              </m.li>
            )
          })}
        </ol></Blueprint>
      </div>

      {/* Skills */}
      <div className={styles.block}>
        <h3 className={styles.blockTitle}>Tools I use <span className={styles.hint}>click a card to open its tools</span></h3>
        <Blueprint tag="CARDS"><SkillCards /></Blueprint>
      </div>
    </section>
  )
}
