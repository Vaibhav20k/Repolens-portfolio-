import { useEffect, useRef } from 'react'
import styles from './CustomCursor.module.css'

/**
 * Trailing orange ring. Runs entirely on refs + one rAF loop, so moving the
 * mouse never re-renders React (the old version re-rendered the whole app
 * on every mousemove). Disabled on touch devices and for reduced motion.
 */
export default function CustomCursor() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!el || !fine || reduce) return

    const target = { x: -100, y: -100 }
    const pos = { x: -100, y: -100 }
    let raf = 0
    let idle = true

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.2
      pos.y += (target.y - pos.y) * 0.2
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      if (Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.3) raf = requestAnimationFrame(tick)
      else idle = true
    }
    const onMove = (e) => {
      target.x = e.clientX
      target.y = e.clientY
      el.dataset.visible = 'true'
      const hot = e.target.closest?.('a, button, summary, [role="button"], canvas')
      el.dataset.hot = hot ? 'true' : 'false'
      if (idle) { idle = false; raf = requestAnimationFrame(tick) }
    }
    const onDown = () => (el.dataset.down = 'true')
    const onUp = () => (el.dataset.down = 'false')
    const onLeave = () => (el.dataset.visible = 'false')

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <div ref={ref} className={styles.ring} aria-hidden="true" />
}
