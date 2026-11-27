// One random accent colour per visit. Importing this file picks the hue and writes the CSS variables on <html>,
// so it must be the first import in main.jsx: later modules read ACCENT while they are being evaluated.
// Saturation and lightness stay fixed so every hue is as bright as the original lime on the dark background.

function hslToRgb(h, s, l) {
  const k = (n) => (n + h / 30) % 12
  const a = s * Math.min(l, 1 - l)
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)]
}
const toHex = (c) => '#' + c.map((x) => x.toString(16).padStart(2, '0')).join('')

function pickHue() {
  try {
    const q = new URLSearchParams(window.location.search).get('hue') // ?hue=200 pins a colour (handy for testing)
    if (q !== null && q !== '' && !Number.isNaN(Number(q))) return ((Number(q) % 360) + 360) % 360
  } catch { /* ignore */ }
  return Math.floor(Math.random() * 360)
}

const hue = pickHue()
const rgb = hslToRgb(hue, 0.9, 0.66)
const hover = hslToRgb(hue, 0.92, 0.76)
const pale = hslToRgb(hue, 0.9, 0.86) // highlights, orb core
const light = hslToRgb(hue, 0.85, 0.8)
const dark = hslToRgb(hue, 0.55, 0.22) // ember end of the portrait ramp
const deep = hslToRgb(hue, 0.6, 0.4)
const ink = hslToRgb(hue, 0.75, 0.26) // the accent as text on the light paper (readable, unlike the bright one)

export const ACCENT = { hue, hex: toHex(rgb), rgb, hover, pale, light, dark, deep }

if (typeof document !== 'undefined') {
  const root = document.documentElement.style
  const trip = (c) => c.join(' ')
  root.setProperty('--color-accent', ACCENT.hex)
  root.setProperty('--color-accent-hover', toHex(hover))
  root.setProperty('--color-amber', toHex(pale))
  root.setProperty('--color-accent-ink', toHex(ink))
  root.setProperty('--accent-rgb', trip(rgb))
  root.setProperty('--color-accent-soft', `rgb(${trip(rgb)} / 0.12)`)
  root.setProperty('--color-accent-line', `rgb(${trip(rgb)} / 0.35)`)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', '#0b0a09')
}
