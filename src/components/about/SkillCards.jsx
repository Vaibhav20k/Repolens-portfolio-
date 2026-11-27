import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import BounceCards from '../ui/BounceCards'
import { portfolioData } from '../../data/portfolioData'
import styles from './SkillCards.module.css'

// gsap is only needed once the list is on screen, so it loads in its own chunk
const ScrambledText = lazy(() => import('../ui/ScrambledText'))

import { ACCENT } from '../../theme/accent'

const ORANGE = ACCENT.hex

// One basic line icon per group, drawn in a 400x400 box. Centred around (200, 170).
const ICONS = {
  // neural network: three layers of nodes, fully connected
  dataScienceML: () => {
    const layers = [
      [120, [110, 170, 230]],
      [200, [95, 145, 195, 245]],
      [280, [140, 200]],
    ]
    let lines = ''
    for (let l = 0; l < layers.length - 1; l++) {
      for (const ya of layers[l][1]) {
        for (const yb of layers[l + 1][1]) {
          lines += `<line x1='${layers[l][0]}' y1='${ya}' x2='${layers[l + 1][0]}' y2='${yb}' stroke='${ORANGE}' stroke-opacity='.4' stroke-width='3'/>`
        }
      }
    }
    const dots = layers.flatMap(([x, ys]) => ys.map((y) => `<circle cx='${x}' cy='${y}' r='11' fill='${ORANGE}'/>`)).join('')
    return lines + dots
  },
  // chip with pins
  aiEngineering: () => {
    const pins = [165, 200, 235]
    const side = [135, 170, 205]
    return (
      `<rect x='140' y='110' width='120' height='120' rx='16' fill='none' stroke='${ORANGE}' stroke-width='6'/>` +
      `<rect x='172' y='142' width='56' height='56' rx='8' fill='${ORANGE}'/>` +
      `<g stroke='${ORANGE}' stroke-width='6' stroke-linecap='round'>` +
      pins.map((x) => `<line x1='${x}' y1='84' x2='${x}' y2='110'/><line x1='${x}' y1='230' x2='${x}' y2='256'/>`).join('') +
      side.map((y) => `<line x1='114' y1='${y}' x2='140' y2='${y}'/><line x1='260' y1='${y}' x2='286' y2='${y}'/>`).join('') +
      `</g>`
    )
  },
  // code brackets
  systemsWeb: () =>
    `<g fill='none' stroke='${ORANGE}' stroke-width='8' stroke-linecap='round' stroke-linejoin='round'>` +
    `<polyline points='150,115 95,170 150,225'/><polyline points='250,115 305,170 250,225'/><line x1='222' y1='105' x2='178' y2='235'/></g>`,
  // database cylinder
  dataInfra: () =>
    `<g fill='none' stroke='${ORANGE}' stroke-width='6' stroke-linecap='round'>` +
    `<ellipse cx='200' cy='112' rx='72' ry='24'/>` +
    `<path d='M128 112 V232 M272 112 V232'/>` +
    `<path d='M128 152 A72 24 0 0 0 272 152'/><path d='M128 192 A72 24 0 0 0 272 192'/><path d='M128 232 A72 24 0 0 0 272 232'/></g>`,
}

function cover(key, label, count, active) {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'>` +
    `<rect width='400' height='400' fill='${active ? '#241610' : '#181614'}'/>` +
    (active ? `<rect x='3' y='3' width='394' height='394' rx='18' fill='none' stroke='${ORANGE}' stroke-width='6'/>` : '') +
    ICONS[key]() +
    `<text x='200' y='318' text-anchor='middle' font-family='JetBrains Mono, Menlo, Consolas, monospace' font-size='25' font-weight='600' fill='#f5f0e8'>${label}</text>` +
    `<text x='200' y='352' text-anchor='middle' font-family='JetBrains Mono, Menlo, Consolas, monospace' font-size='19' fill='#a39d92'>${count} tools</text>` +
    `</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const slug = (label) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** Four skill groups as bouncing cards; click one to decode its tools below. */
export default function SkillCards() {
  const { skills, skillLabels } = portfolioData
  const keys = Object.keys(skills)
  const [active, setActive] = useState(0)
  const [width, setWidth] = useState(760)
  const [near, setNear] = useState(false) // load gsap only when the section is about to be seen
  const stageRef = useRef(null)

  useEffect(() => {
    const el = stageRef.current
    if (!el) return undefined
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect() } }, { rootMargin: '400px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return undefined
    const update = () => setWidth(Math.max(280, Math.min(820, el.clientWidth)))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const cardSize = Math.round(Math.min(200, Math.max(92, width / 3.4)))
  const spread = Math.min(cardSize * 0.92, (width - cardSize - 12) / (keys.length - 1))
  const images = useMemo(
    () =>
      keys.map((k, i) => ({
        src: cover(k, skillLabels[k], skills[k].length, i === active),
        alt: `${skillLabels[k]}, ${skills[k].length} tools. Show the list.`,
      })),
    [keys, skills, skillLabels, active]
  )

  const key = keys[active]
  const text = skills[key].join('  ·  ')

  return (
    <div className={styles.skills}>
      <div ref={stageRef} className={styles.stage}>
        <BounceCards
          images={images}
          containerWidth={width}
          containerHeight={cardSize + 56}
          cardSize={cardSize}
          spread={spread}
          rotation={7}
          arc={10}
          pushDistance={Math.round(Math.min(110, cardSize * 0.5))}
          hoverScale={1.06}
          bounciness={0.6}
          animationDelay={0.2}
          animationStagger={0.08}
          borderWidth={2}
          borderColor="#2b2723"
          radius={Math.round(cardSize * 0.11)}
          onCardClick={setActive}
        />
      </div>

      <div className={styles.panel} aria-live="polite">
        <p className={styles.cmd}>
          <span>$</span> cat skills/{slug(skillLabels[key])} <em>{skills[key].length} tools</em>
        </p>
        {!near ? <p className={styles.plain}>{text}</p> : (
        <Suspense fallback={<p className={styles.plain}>{text}</p>}>
          <ScrambledText
            key={key}
            effect="scramble"
            radius={100}
            strength={1}
            trail={0.6}
            duration={1.2}
            speed={0.5}
            scrambleChars=".:"
            scrambleColor={ORANGE}
            clickBurst
            intro
            style={{
              margin: 0,
              maxWidth: '100%',
              fontFamily: 'var(--font-terminal)',
              fontSize: 'clamp(15px, 1.5vw, 20px)',
              lineHeight: 1.9,
              color: 'var(--color-text-primary)',
            }}
          >
            {text}
          </ScrambledText>
        </Suspense>
        )}
      </div>
    </div>
  )
}
