import React, { useEffect, useRef, useState } from 'react'
import { PETS, Sprite } from './petSprites'
import s from './Pets.module.css'

const SIZE = 118
const STORAGE_KEY = 'vk-pet'
const CRUISE_ALT = 52 // how high the owl flies above the ground, in px

const read = () => { try { return localStorage.getItem(STORAGE_KEY) } catch { return null } }
const write = (id) => { try { localStorage.setItem(STORAGE_KEY, id) } catch { /* private mode */ } }
const pickInitial = () => {
  const saved = read()
  return PETS.find((p) => p.id === saved) || PETS[Math.floor(Math.random() * PETS.length)]
}
const rand = (a, b) => a + Math.random() * (b - a)
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

// Where the pet may stand. On the landing it roams the whole screen; on the site it keeps to the floor.
function bounds(mode) {
  const W = window.innerWidth
  const H = window.innerHeight
  return mode === 'free'
    ? { x0: SIZE / 2 + 8, x1: W - SIZE / 2 - 8, y0: 150, y1: H - 34 }
    : { x0: SIZE / 2 + 8, x1: W - SIZE / 2 - 8, y0: H - 120, y1: H - 30 }
}

/**
 * A pet that wanders the page: it walks to random spots, sits, blinks, falls asleep after a while,
 * and every so often follows the cursor for 4-5 seconds. The owl flies for longer trips: it lifts off,
 * flaps, banks (tilts) into the direction of travel, casts a smaller shadow while it is high and lands.
 * You can pick any pet up with the mouse (or a finger), carry it anywhere and drop it; a click without
 * moving makes it jump. `mode="free"` (landing) roams the whole screen, `mode="floor"` the bottom edge.
 */
export default function RoamingPet({ mode = 'floor' }) {
  const [pet, setPet] = useState(pickInitial)
  const [open, setOpen] = useState(false)
  const petRef = useRef(pet)
  petRef.current = pet
  const modeRef = useRef(mode)
  modeRef.current = mode

  const elRef = useRef(null)
  const airRef = useRef(null)
  const flipRef = useRef(null)
  const bubbleRef = useRef(null)
  const heartRef = useRef(null)
  const sayRef = useRef(() => {})
  const downRef = useRef(() => {})
  const menuRef = useRef(null)

  useEffect(() => {
    const el = elRef.current
    const air = airRef.current
    const flip = flipRef.current
    if (!el || !air || !flip) return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const b0 = bounds(modeRef.current)
    const now0 = performance.now()
    const st = {
      x: rand(b0.x0, b0.x1), y: rand(b0.y0, b0.y1), tx: 0, ty: 0, vy: 0, floorY: 0,
      mode: 'idle', until: now0 + 1200, dir: 1, speed: 90, idleSince: now0,
      cx: -1, cy: -1, cT: 0, followUntil: 0, bubbleTimer: 0,
      alt: 0, tilt: 0, landing: false, flying: false,
    }
    const drag = { active: false, moved: false, sx: 0, sy: 0, dx: 0, dy: 0, id: -1 }
    let raf = 0
    let last = now0

    const setState = (v) => { if (st.mode !== v) { st.mode = v; el.dataset.state = v } }
    const canFly = () => !!petRef.current.flies && !reduce
    const depthOf = (b) => (modeRef.current === 'free' ? 0.84 + 0.34 * clamp((st.y - b.y0) / Math.max(1, b.y1 - b.y0), 0, 1) : 1)
    const place = () => {
      const b = bounds(modeRef.current)
      const depth = depthOf(b)
      el.style.transform = `translate3d(${(st.x - SIZE / 2).toFixed(1)}px, ${(st.y - SIZE).toFixed(1)}px, 0) scale(${depth.toFixed(3)})`
      el.style.transformOrigin = '50% 100%'
      el.style.zIndex = String(Math.round(st.y) + (st.mode === 'held' ? 5000 : 0))
      el.style.setProperty('--alt', st.alt.toFixed(1))
      air.style.transform = `translateY(${(-st.alt).toFixed(1)}px) rotate(${st.tilt.toFixed(2)}deg)`
      flip.style.transform = `scaleX(${st.dir})`
    }
    const settleAir = (dt) => {
      // back on the ground: lower and level out
      const k = Math.min(1, dt * 8)
      st.alt += (0 - st.alt) * k
      st.tilt += (0 - st.tilt) * k
      if (st.alt < 0.2) st.alt = 0
      if (Math.abs(st.tilt) < 0.1) st.tilt = 0
    }
    const pickTarget = (near) => {
      const b = bounds(modeRef.current)
      if (near) {
        st.tx = clamp(near.x + rand(-140, 140), b.x0, b.x1)
        st.ty = clamp(near.y + rand(60, 140), b.y0, b.y1)
      } else {
        st.tx = rand(b.x0, b.x1)
        st.ty = rand(b.y0, b.y1)
      }
      const dist = Math.hypot(st.tx - st.x, st.ty - st.y)
      st.landing = false
      if (canFly() && (dist > 170 || Math.random() < 0.3)) {
        st.speed = rand(160, 215)
        st.flying = true
        setState('fly')
      } else {
        st.speed = rand(62, 100)
        st.flying = false
        setState('walk')
      }
    }

    const say = (text) => {
      const bub = bubbleRef.current
      if (!bub || !text) return
      bub.textContent = text
      bub.dataset.on = ''
      clearTimeout(st.bubbleTimer)
      st.bubbleTimer = setTimeout(() => { delete bub.dataset.on }, 2600)
    }
    sayRef.current = say

    const hop = (line) => {
      if (reduce) return
      const heart = heartRef.current
      setState('jump')
      st.until = performance.now() + 560
      st.idleSince = performance.now()
      if (heart) { delete heart.dataset.on; void heart.offsetWidth; heart.dataset.on = '' }
      const lines = petRef.current.lines
      say(line || lines[Math.floor(Math.random() * lines.length)])
    }

    // one step of travel toward (gx, gy); flying lifts the pet, banks it and flaps the wings
    const travel = (gx, gy, speed, dt, now, flying) => {
      const dx = gx - st.x
      const dy = gy - st.y
      const dist = Math.hypot(dx, dy)
      if (dist > 1) {
        const step = Math.min(dist, speed * dt)
        st.x += (dx / dist) * step
        st.y += (dy / dist) * step
        if (Math.abs(dx) > 4) st.dir = dx > 0 ? 1 : -1
      }
      if (flying) {
        const near = Math.min(1, dist / 120)
        const target = (st.landing ? 0 : CRUISE_ALT * Math.max(near, 0.0)) + (st.landing ? 0 : Math.sin(now / 170) * 3)
        st.alt += (target - st.alt) * Math.min(1, dt * 5)
        // bank into the direction of travel; a little extra lean while climbing
        const vx = dist > 1 ? (dx / dist) * (speed / 200) : 0
        const climb = clamp((target - st.alt) / 30, -1, 1)
        const tiltTarget = clamp(vx * 22 + climb * 5 * st.dir, -26, 26)
        st.tilt += (tiltTarget - st.tilt) * Math.min(1, dt * 6)
      } else settleAir(dt)
      return dist
    }

    // ── pick up and drop ───────────────────────────────────────────────────
    const onDragMove = (e) => {
      st.cx = e.clientX; st.cy = e.clientY; st.cT = performance.now()
      if (!drag.active || e.pointerId !== drag.id) return
      if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) {
        drag.moved = true
        st.followUntil = 0
        st.alt = 0; st.tilt = 0; st.landing = false
        setState('held')
        say('wheee!')
      }
      if (drag.moved) {
        st.x = clamp(e.clientX + drag.dx, SIZE / 2, window.innerWidth - SIZE / 2)
        st.y = clamp(e.clientY + drag.dy, SIZE, window.innerHeight)
        place()
      }
    }
    const endDrag = (e) => {
      if (!drag.active || (e && e.pointerId !== drag.id)) return
      drag.active = false
      try { flip.releasePointerCapture(drag.id) } catch { /* already released */ }
      if (!drag.moved) { hop(); return }
      // dropped: gravity pulls it to the ground, then it hops
      const b = bounds(modeRef.current)
      const free = modeRef.current === 'free'
      st.floorY = free ? clamp(st.y + 26, b.y0, b.y1) : (st.y >= b.y0 ? clamp(st.y, b.y0, b.y1) : rand(b.y0, b.y1))
      st.x = clamp(st.x, b.x0, b.x1)
      st.vy = 0
      st.idleSince = performance.now()
      if (reduce) { st.y = st.floorY; setState('idle'); place(); return }
      setState('fall')
      wake()
    }
    downRef.current = (e) => {
      if (e.button !== undefined && e.button !== 0) return
      drag.active = true
      drag.moved = false
      drag.id = e.pointerId
      drag.sx = e.clientX; drag.sy = e.clientY
      drag.dx = st.x - e.clientX
      drag.dy = st.y - e.clientY
      try { flip.setPointerCapture(e.pointerId) } catch { /* not capturable */ }
    }

    const cursorFresh = (now) => st.cx >= 0 && now - st.cT < 8000

    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (document.hidden) return
      if (st.mode === 'held') { place(); return }

      if (st.mode === 'fall') {
        st.vy += 2200 * dt
        st.y += st.vy * dt
        if (st.y >= st.floorY) { st.y = st.floorY; hop('oof!') }
        place()
        return
      }

      // keep inside the area when the mode or window size changes
      const b = bounds(modeRef.current)
      if (st.y < b.y0 || st.y > b.y1 || st.x < b.x0 || st.x > b.x1) {
        if (st.mode !== 'walk' && st.mode !== 'fly') pickTarget()
        else { st.ty = clamp(st.ty, b.y0, b.y1); st.tx = clamp(st.tx, b.x0, b.x1) }
      }

      // following the cursor for a few seconds
      if (st.followUntil > now && cursorFresh(now)) {
        const side = st.cx > st.x ? -1 : 1
        const gx = clamp(st.cx + side * 90, b.x0, b.x1)
        const gy = clamp(st.cy + 20, b.y0, b.y1)
        const far = Math.hypot(gx - st.x, gy - st.y)
        const fly = canFly() && far > 130
        st.landing = !fly
        if (far > 14) {
          setState(fly ? 'fly' : 'walk')
          travel(gx, gy, fly ? 230 : 150, dt, now, fly)
        } else { setState('idle'); settleAir(dt) }
        if (Math.abs(st.cx - st.x) > 6) st.dir = st.cx > st.x ? 1 : -1
        place()
        return
      }
      if (st.followUntil) { st.followUntil = 0; st.landing = true; if (st.alt < 3) { setState('idle'); st.until = now + 1500; st.idleSince = now } }

      if (st.mode === 'walk' || st.mode === 'fly') {
        const dist = travel(st.tx, st.ty, st.speed, dt, now, st.mode === 'fly')
        if (dist < 4) {
          if (st.mode === 'fly') {
            st.landing = true // finish the descent, then touch down
            if (st.alt < 3) { st.alt = 0; st.tilt = 0; setState('idle'); st.until = now + rand(1200, 3600); st.idleSince = now; st.landing = false }
          } else { setState('idle'); st.until = now + rand(1200, 3600); st.idleSince = now }
        }
      } else if (st.mode === 'jump') {
        settleAir(dt)
        if (now >= st.until) { setState('idle'); st.until = now + 900 }
      } else if (st.mode === 'sleep') {
        settleAir(dt)
      } else {
        settleAir(dt)
        if (now >= st.until) {
          const sleepy = now - st.idleSince > 22000
          const r = Math.random()
          if (sleepy && r < 0.5) setState('sleep')
          else if (r < 0.22 && cursorFresh(now)) {
            st.followUntil = now + rand(4000, 5000)
            say('wait for me!')
          } else if (r < 0.3 && st.cx >= 0) pickTarget({ x: st.cx, y: st.cy })
          else if (r < 0.88) pickTarget()
          else { st.until = now + rand(1500, 3500) }
        }
      }
      place()
    }

    const wake = () => { if (!raf && !reduce) { last = performance.now(); raf = requestAnimationFrame(frame) } }

    const onMove = (e) => {
      onDragMove(e)
      if (st.mode === 'sleep' && !drag.active && Math.hypot(e.clientX - st.x, e.clientY - (st.y - 40)) < 170) {
        setState('idle'); st.until = performance.now() + 600; st.idleSince = performance.now()
        say('…huh?')
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', endDrag)
    window.addEventListener('pointercancel', endDrag)
    const onSay = (e) => say(e.detail)
    window.addEventListener('pet-say', onSay)

    el.dataset.state = 'idle'
    place()
    if (!reduce) raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(st.bubbleTimer)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', endDrag)
      window.removeEventListener('pointercancel', endDrag)
      window.removeEventListener('pet-say', onSay)
      sayRef.current = () => {}
      downRef.current = () => {}
    }
  }, [])

  // close the picker on Escape or an outside click
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onDown = (e) => { if (!menuRef.current?.contains(e.target)) setOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const choose = (p) => {
    setPet(p)
    write(p.id)
    setOpen(false)
    setTimeout(() => sayRef.current(`hi, I'm ${p.name}`), 60)
  }

  return (
    <div className={s.layer} style={{ zIndex: mode === 'free' ? 5100 : 900 }}>
      <div ref={elRef} className={s.pet} style={{ width: SIZE, height: SIZE }}>
        <span className={s.shadow} aria-hidden="true" />
        <span ref={bubbleRef} className={s.bubble} aria-hidden="true" />
        <span className={s.zzz} aria-hidden="true">z z z</span>
        <svg ref={heartRef} className={s.heart} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 5 6 5c2 0 3.4 1.1 4.2 2.4h3.6C14.6 6.1 16 5 18 5c3.3 0 5.1 3.4 3.6 6.8C19.5 16.4 12 21 12 21z" />
        </svg>
        <div ref={airRef} className={s.air}>
          <div ref={flipRef} className={s.flip} onPointerDown={(e) => downRef.current(e)} title="Pick me up">
            <Sprite pet={pet} />
          </div>
        </div>
      </div>

      <div className={s.picker} ref={menuRef}>
        {open && (
          <div className={s.menu} role="radiogroup" aria-label="Choose your pet">
            {PETS.map((p) => (
              <button key={p.id} type="button" role="radio" aria-checked={p.id === pet.id} className={s.option} onClick={() => choose(p)}>
                <span className={s.mini}><Sprite pet={p} viewBox={p.headBox} still /></span>
                <span>{p.name}<small>{p.id}</small></span>
              </button>
            ))}
          </div>
        )}
        <button type="button" className={s.toggle} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((v) => !v)}>
          <span className={s.mini}><Sprite pet={pet} viewBox={pet.headBox} still /></span>
          change pet
        </button>
      </div>
    </div>
  )
}
