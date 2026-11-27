import React from 'react'
import s from './Pets.module.css'

/**
 * Three original pets, drawn as shaded flat SVG: soft gradients, highlights and feather/fur detail,
 * but still big-eyed and cute. The fox and robot face right (the engine mirrors them); the owl faces front.
 * Parts the CSS animates: legA/legB, armA/armB (wings on the owl), tail, head, eyes, bodyBob.
 * `still` draws it without animation classes (picker icons). The ground shadow is drawn by the roaming layer.
 */

const c = (still, cls) => (still ? '' : cls)

function Owl({ still }) {
  return (
    <>
      <defs>
        <radialGradient id="owl-body" cx="45%" cy="30%" r="80%">
          <stop offset="0" stopColor="#e0a86a" /><stop offset=".6" stopColor="#b97a40" /><stop offset="1" stopColor="#8a5428" />
        </radialGradient>
        <linearGradient id="owl-belly" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6e2" /><stop offset="1" stopColor="#efd5a6" />
        </linearGradient>
        <linearGradient id="owl-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a8693a" /><stop offset="1" stopColor="#6f4220" />
        </linearGradient>
        <radialGradient id="owl-iris" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffe08a" /><stop offset=".7" stopColor="#f5a623" /><stop offset="1" stopColor="#c97a08" />
        </radialGradient>
      </defs>

      {/* talons */}
      <g className={c(still, s.legA)}>
        <ellipse cx="41" cy="90" rx="9" ry="4.2" fill="#f2a53a" />
        <path d="M34 91 l-2 3 M38 93 l-1 3 M43 93 l1 3" stroke="#c97a1a" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <g className={c(still, s.legB)}>
        <ellipse cx="59" cy="90" rx="9" ry="4.2" fill="#f2a53a" />
        <path d="M66 91 l2 3 M62 93 l1 3 M57 93 l-1 3" stroke="#c97a1a" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      <g className={c(still, s.bodyBob)}>
        {/* body */}
        <ellipse cx="50" cy="58" rx="31" ry="33" fill="url(#owl-body)" />
        <ellipse cx="50" cy="76" rx="26" ry="14" fill="#5a3416" opacity=".14" />
        {/* belly with feather scallops */}
        <ellipse cx="50" cy="68" rx="20" ry="23" fill="url(#owl-belly)" />
        <g fill="none" stroke="#c48a4a" strokeWidth="2" strokeLinecap="round" opacity=".75">
          <path d="M38 62 q4 4.5 8 0" /><path d="M46 60 q4 4.5 8 0" /><path d="M54 62 q4 4.5 8 0" />
          <path d="M40 71 q4 4.5 8 0" /><path d="M48 70 q4 4.5 8 0" /><path d="M56 71 q4 4.5 8 0" />
          <path d="M44 80 q4 4.5 8 0" /><path d="M52 80 q4 4.5 8 0" />
        </g>

        {/* wings: folded by default, they spread and flap in flight */}
        <g className={c(still, s.armA)} style={still ? undefined : { transformOrigin: '88% 8%' }}>
          <path d="M28 46 C13 48 6 68 12 92 C17 86 20 88 24 82 C28 86 31 76 31 67 C32 58 32 51 28 46Z" fill="url(#owl-wing)" />
          <path d="M16 78 q4-8 7-18 M22 80 q3-8 5-16" stroke="#e0b07a" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".55" />
        </g>
        <g className={c(still, s.armB)} style={still ? undefined : { transformOrigin: '12% 8%' }}>
          <path d="M72 46 C87 48 94 68 88 92 C83 86 80 88 76 82 C72 86 69 76 69 67 C68 58 68 51 72 46Z" fill="url(#owl-wing)" />
          <path d="M84 78 q-4-8 -7-18 M78 80 q-3-8 -5-16" stroke="#e0b07a" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".55" />
        </g>

        <g className={c(still, s.head)}>
          {/* ear tufts */}
          <path d="M26 34 C22 24 22 16 24 10 C32 14 38 20 42 27Z" fill="#7a4a26" />
          <path d="M74 34 C78 24 78 16 76 10 C68 14 62 20 58 27Z" fill="#7a4a26" />
          {/* facial disc */}
          <path d="M50 30 C36 24 24 32 26 46 C28 56 40 58 50 52 C60 58 72 56 74 46 C76 32 64 24 50 30Z" fill="#f6e3bd" stroke="#b8793a" strokeWidth="1.2" />
          {/* brows */}
          <path d="M28 33 q9-6 18 0" stroke="#6a3f1e" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M54 33 q9-6 18 0" stroke="#6a3f1e" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* eyes */}
          <g className={c(still, s.eyes)}>
            <circle cx="37" cy="44" r="11.5" fill="url(#owl-iris)" stroke="#6a3f1e" strokeWidth="2.2" />
            <circle cx="63" cy="44" r="11.5" fill="url(#owl-iris)" stroke="#6a3f1e" strokeWidth="2.2" />
            <circle cx="38" cy="45" r="6.2" fill="#140c05" /><circle cx="62" cy="45" r="6.2" fill="#140c05" />
            <circle cx="40" cy="42.4" r="2.2" fill="#fff" /><circle cx="64" cy="42.4" r="2.2" fill="#fff" />
            <circle cx="36" cy="48" r="1" fill="#fff" opacity=".8" /><circle cx="60" cy="48" r="1" fill="#fff" opacity=".8" />
          </g>
          {/* beak */}
          <path d="M45.5 51 Q50 48 54.5 51 Q53 60 50 63 Q47 60 45.5 51Z" fill="#f5a524" stroke="#c9780a" strokeWidth="1.2" strokeLinejoin="round" />
        </g>
      </g>
    </>
  )
}

function Fox({ still }) {
  const sock = '#3a1c0e'
  return (
    <>
      <defs>
        <linearGradient id="fox-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9248" /><stop offset=".7" stopColor="#f0661f" /><stop offset="1" stopColor="#d9531a" />
        </linearGradient>
        <linearGradient id="fox-cream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f6dfc2" />
        </linearGradient>
      </defs>

      {/* tail */}
      <g className={c(still, s.tail)}>
        <path d="M27 68 C1 72 -3 38 20 31 C25 43 28 55 36 62Z" fill="url(#fox-fur)" />
        <path d="M8 54 C5 44 10 36 20 31 C21 39 19 46 15 53Z" fill="url(#fox-cream)" />
        <path d="M18 60 q-8-10 -2-22" stroke="#c4501a" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".5" />
      </g>

      {/* back legs */}
      <g className={c(still, s.legA)}><rect x="30" y="75" width="9" height="16" rx="4.5" fill={sock} /><rect x="30" y="75" width="9" height="6" rx="3" fill="#ec6a22" /></g>
      <g className={c(still, s.legB)}><rect x="41" y="75" width="9" height="16" rx="4.5" fill={sock} /><rect x="41" y="75" width="9" height="6" rx="3" fill="#ec6a22" /></g>

      <g className={c(still, s.bodyBob)}>
        <ellipse cx="50" cy="66" rx="27.5" ry="16.5" fill="url(#fox-fur)" />
        <ellipse cx="57" cy="73" rx="17" ry="8" fill="url(#fox-cream)" />
        <path d="M30 60 q8-6 18-5" stroke="#ffb27a" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".6" />
        <g className={c(still, s.head)}>
          {/* ears */}
          <path d="M57 39 L60 18 L73 32Z" fill="url(#fox-fur)" /><path d="M61 35 L62 25 L68 32Z" fill="#3a1c0e" />
          <path d="M82 37 L83 16 L94 31Z" fill="url(#fox-fur)" /><path d="M83 33 L84 23 L89 30Z" fill="#3a1c0e" />
          {/* head */}
          <path d="M55 49 C55 36 67 31 79 33 C89 35 97 45 100 54 C93 59 84 62 72 62 C62 62 55 57 55 49Z" fill="url(#fox-fur)" />
          {/* cheeks and chin */}
          <path d="M59 57 C67 52 82 54 100 54 C93 60 84 64 72 64 C66 64 62 61 59 57Z" fill="url(#fox-cream)" />
          <path d="M66 46 q-6 8 2 14 q-8-3-10-10Z" fill="#fffaf0" opacity=".9" />
          {/* eye */}
          <g className={c(still, s.eyes)}>
            <ellipse cx="75" cy="46" rx="4" ry="4.6" fill="#1b0f08" />
            <circle cx="76.2" cy="44.4" r="1.5" fill="#fff" /><circle cx="73.8" cy="47.6" r=".8" fill="#fff" opacity=".8" />
          </g>
          <path d="M70 41 q5-3 10 0" stroke="#3a1c0e" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          {/* nose */}
          <ellipse cx="98.6" cy="54" rx="3.6" ry="3" fill="#1b0f08" /><circle cx="97.6" cy="53" r="1" fill="#fff" opacity=".7" />
          <path d="M92 59 q4 2 8 0" stroke="#3a1c0e" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* front legs */}
      <g className={c(still, s.legB)}><rect x="60" y="75" width="9" height="16" rx="4.5" fill={sock} /><rect x="60" y="75" width="9" height="6" rx="3" fill="#ec6a22" /></g>
      <g className={c(still, s.legA)}><rect x="71" y="75" width="9" height="16" rx="4.5" fill={sock} /><rect x="71" y="75" width="9" height="6" rx="3" fill="#ec6a22" /></g>
    </>
  )
}

function Robot({ still }) {
  return (
    <>
      <defs>
        <linearGradient id="rb-main" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7cf0ff" /><stop offset=".55" stopColor="#22c9e8" /><stop offset="1" stopColor="#0a8fb3" />
        </linearGradient>
        <linearGradient id="rb-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#13a9cc" /><stop offset="1" stopColor="#076c88" />
        </linearGradient>
        <linearGradient id="rb-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12394a" /><stop offset="1" stopColor="#06141c" />
        </linearGradient>
        <radialGradient id="rb-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fde047" stopOpacity=".9" /><stop offset="1" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className={c(still, s.legA)}><rect x="35" y="80" width="11" height="12" rx="4.5" fill="url(#rb-dark)" /><rect x="33" y="88" width="15" height="5" rx="2.5" fill="#055468" /></g>
      <g className={c(still, s.legB)}><rect x="54" y="80" width="11" height="12" rx="4.5" fill="url(#rb-dark)" /><rect x="52" y="88" width="15" height="5" rx="2.5" fill="#055468" /></g>

      <g className={c(still, s.bodyBob)}>
        {/* arms */}
        <g className={c(still, s.armA)}><rect x="16" y="58" width="11" height="21" rx="5.5" fill="url(#rb-dark)" /><circle cx="21.5" cy="79" r="5.5" fill="#055468" /></g>
        <g className={c(still, s.armB)}><rect x="73" y="58" width="11" height="21" rx="5.5" fill="url(#rb-dark)" /><circle cx="78.5" cy="79" r="5.5" fill="#055468" /></g>
        {/* torso */}
        <rect x="29" y="55" width="42" height="29" rx="12" fill="url(#rb-main)" />
        <path d="M34 60 q6-4 14-3" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity=".55" />
        <rect x="37" y="63" width="26" height="13" rx="6" fill="url(#rb-screen)" />
        <circle cx="50" cy="69.5" r="9" fill="url(#rb-glow)" className={c(still, s.glow)} />
        <circle cx="50" cy="69.5" r="3.6" fill="#fde047" />

        <g className={c(still, s.head)}>
          {/* antenna */}
          <line x1="50" y1="17" x2="50" y2="8" stroke="#0a8fb3" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="50" cy="6.5" r="9" fill="url(#rb-glow)" className={c(still, s.glow)} />
          <circle cx="50" cy="6.5" r="4.6" fill="#fde047" /><circle cx="48.6" cy="5" r="1.4" fill="#fff" opacity=".9" />
          {/* ear pods */}
          <rect x="13" y="29" width="9" height="17" rx="4.5" fill="url(#rb-dark)" />
          <rect x="78" y="29" width="9" height="17" rx="4.5" fill="url(#rb-dark)" />
          {/* head shell */}
          <rect x="20" y="15" width="60" height="45" rx="17" fill="url(#rb-main)" />
          <path d="M27 24 q8-8 22-8" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".6" />
          {/* face screen */}
          <rect x="26" y="22" width="48" height="31" rx="12" fill="url(#rb-screen)" />
          <path d="M31 27 q9-4 20-3" stroke="#7cf0ff" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".35" />
          <g className={c(still, s.eyes)}>
            <rect x="34" y="29" width="10" height="14" rx="5" fill="#a3e635" /><rect x="56" y="29" width="10" height="14" rx="5" fill="#a3e635" />
            <rect x="36" y="31" width="3.4" height="5" rx="1.7" fill="#eaffb8" /><rect x="58" y="31" width="3.4" height="5" rx="1.7" fill="#eaffb8" />
          </g>
          <path d="M43 48 q7 5 14 0" stroke="#a3e635" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="30.5" cy="47" r="3" fill="#ff7ab8" opacity=".55" /><circle cx="69.5" cy="47" r="3" fill="#ff7ab8" opacity=".55" />
        </g>
      </g>
    </>
  )
}

export const PETS = [
  { id: 'fox', name: 'Ember', Body: Fox, headBox: '48 10 56 60', lines: ['yip!', 'hehe', 'psst, over here'] },
  { id: 'owl', name: 'Hoot', Body: Owl, flies: true, headBox: '14 4 72 64', lines: ['hoo!', 'hoot hoot', 'who goes there?'] },
  { id: 'robot', name: 'Zap', Body: Robot, headBox: '8 0 84 62', lines: ['bzzt!', 'beep boop', 'zap!'] },
]

export function Sprite({ pet, viewBox = '0 0 100 100', still = false, className = '' }) {
  const { Body } = pet
  return (
    <svg className={`${s.sprite} ${className}`} viewBox={viewBox} aria-hidden="true" focusable="false">
      <Body still={still} />
    </svg>
  )
}
