import React, { useEffect, useRef, useState } from 'react'
import { Search } from 'lucide-react'

import { audioSystem } from '../../shared/portfolio/audio'

export function Mascots() {
  const [ready, setReady] = useState(false)
  const [, setFrame] = useState(0)
  const mascots = useRef<Mascot[]>([])
  const mouse = useRef({ x: -9999, y: -9999 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setTimeout(() => {
      const w = window.innerWidth
      mascots.current = [makeMascot('thief', -100, w * 0.3), makeMascot('scout', w + 50, w * 0.7)]
      setReady(true)
    }, 500)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!ready) return
    const onMove = (e: MouseEvent) => (mouse.current = { x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', onMove)

    let raf = 0
    let last = 0
    let ticks = 0
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (document.hidden || now - last < 33) return // ~30 fps
      last = now
      ticks++
      const w = window.innerWidth
      const h = window.innerHeight
      const desktop = w >= 768

      // Greetings at 5 s and 7 s
      if (ticks === 150) say(mascots.current[0], 'Salut ! 👋')
      if (ticks === 210) say(mascots.current[1], 'Bienvenue ! ✨')

      for (const m of mascots.current) {
        // Speech countdown
        if (m.speech && --m.speechTimer <= 0) m.speech = null

        // Flip / jump physics
        if (m.y < 0 || m.vy !== 0) {
          m.vy += 0.6
          m.y += m.vy
          m.rot += m.flip ? 12 : 0
          if (m.y >= 0) {
            m.y = 0
            m.vy = 0
            m.rot = 0
            m.flip = false
          }
        }

        // Flee the cursor
        const cx = m.x + 25
        const cy = h - 35
        const dist = Math.hypot(mouse.current.x - cx, mouse.current.y - cy)
        if (desktop && dist < 150 && m.state !== 'running' && m.y === 0) {
          m.state = 'running'
          const away = mouse.current.x < cx ? 1 : -1
          m.target = clamp(m.x + away * 300, 10, w - 60)
          m.timer = 60
        }

        // Pick the next behaviour when the timer runs out
        if (--m.timer <= 0 && m.state !== 'running') choose(m, w)

        // Walking physics
        if (m.state === 'walking' || m.state === 'running') {
          const fast = m.state === 'running'
          const dx = m.target - m.x
          if (Math.abs(dx) < 6) {
            m.vx *= 0.8
            if (Math.abs(m.vx) < 0.1) {
              m.vx = 0
              m.state = 'idle'
              m.timer = rand(60, 120)
            }
          } else {
            m.vx += Math.sign(dx) * (fast ? 0.4 : 0.05)
            const max = fast ? 6 : 1.5
            m.vx = clamp(m.vx, -max, max)
          }
          if (Math.abs(m.vx) > 0.05) m.dir = m.vx > 0 ? 1 : -1
          m.x = clamp(m.x + m.vx, -100, w + 60)
        }
      }
      setFrame(ticks)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [ready])

  if (!ready) return null

  const poke = (m: Mascot) => {
    audioSystem.play('click', 0.4)
    const r = Math.random()
    if (r < 0.35) {
      m.vy = -12
      m.flip = true
    } else if (r < 0.7) {
      m.state = 'waving'
      m.timer = 60
      say(m, pick(m.id === 'thief' ? THIEF_LINES : SCOUT_LINES))
    } else {
      m.vy = -8
      m.flip = true
      say(m, 'Youpi ! 🎉')
    }
  }

  return (
    <div className="pointer-events-none sticky bottom-0 z-[100] h-0 w-full overflow-x-clip" aria-hidden>
      {mascots.current.map((m) => (
        <MascotSprite key={m.id} m={m} onPoke={() => poke(m)} />
      ))}
    </div>
  )
}

function MascotSprite({ m, onPoke }: { m: Mascot; onPoke: () => void }) {
  const moving = m.state === 'walking' || m.state === 'running'
  const legClass = m.state === 'running' ? 'leg-walk-fast' : moving ? 'leg-walk-slow' : ''
  const airborne = m.y < 0

  return (
    <div
      className="pointer-events-auto absolute bottom-1 h-[66px] w-[50px] cursor-pointer select-none"
      style={{ transform: `translate3d(${m.x}px, ${m.y}px, 0)` }}
      onClick={onPoke}
    >
      {/* Speech bubble — never mirrored */}
      {m.speech && (
        <div
          key={m.speech}
          className="absolute bottom-[78px] left-1/2 whitespace-nowrap rounded-lg border-2 border-black bg-white px-2.5 py-1 text-[11px] font-bold text-black shadow-[2px_2px_0_0_#000] dark:border-white dark:bg-neutral-900 dark:text-white dark:shadow-[2px_2px_0_0_rgba(255,255,255,0.25)]"
          style={{ animation: 'speechPop 0.3s cubic-bezier(0.23, 1, 0.32, 1) forwards' }}
        >
          {m.speech}
          <span className="absolute -bottom-[6px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-black bg-white dark:border-white dark:bg-neutral-900" />
        </div>
      )}

      {/* State marks above the head */}
      {m.state === 'sleeping' && (
        <div className="absolute -top-5 right-0 animate-pulse text-xs font-black text-black dark:text-white">
          z <span className="text-sm">Z</span>
        </div>
      )}
      {m.state === 'running' && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-lg font-black text-black dark:text-white">!</div>
      )}

      {/* Ground shadow */}
      <div
        className="absolute -bottom-0.5 left-1/2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/20 blur-[2px] transition-[transform,opacity] duration-150 dark:bg-white/20"
        style={{ transform: `translateX(-50%) scale(${airborne ? 0.5 : 1})`, opacity: airborne ? 0.3 : 1 }}
      />

      <div className="absolute inset-0" style={{ transform: `scaleX(${m.dir}) rotate(${m.rot}deg)` }}>
        {/* Legs */}
        <div className="absolute bottom-0 left-[13px] h-[14px] w-[6px]">
          <div className={`h-full w-full origin-top rounded-full bg-black dark:bg-white ${legClass}`} />
        </div>
        <div className="absolute bottom-0 right-[13px] h-[14px] w-[6px]">
          <div
            className={`h-full w-full origin-top rounded-full bg-black dark:bg-white ${legClass}`}
            style={{ animationDelay: m.state === 'running' ? '-100ms' : '-250ms' }}
          />
        </div>

        {/* Body */}
        <div className={`absolute left-0 top-0 h-[50px] w-[50px] rounded-[18px] bg-black dark:bg-white ${m.state === 'running' ? 'anim-squash' : ''}`}>
          <Eyes state={m.state} />

          {m.id === 'thief' ? (
            <span className="absolute -bottom-1 -right-2 rounded border-2 border-black bg-white px-1 text-[8px] font-black leading-tight text-black dark:border-white dark:bg-black dark:text-white">
              {'</>'}
            </span>
          ) : (
            <span className="absolute -right-3 top-5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-black bg-white text-black dark:border-white dark:bg-black dark:text-white">
              <Search className="h-3 w-3" strokeWidth={3} />
            </span>
          )}

          {m.state === 'waving' && (
            <span
              className="absolute -left-3 top-1 h-3.5 w-3.5 origin-bottom-right rounded-full border-2 border-black bg-white dark:border-white dark:bg-black"
              style={{ animation: 'mascotWave 0.4s ease-in-out infinite alternate' }}
            />
          )}
        </div>
      </div>
    </div>
  )
}

function Eyes({ state }: { state: MascotState }) {
  const happy = state === 'waving'
  const sleeping = state === 'sleeping'
  const scared = state === 'running'
  const eye = 'h-[12px] w-[8px] rounded-full bg-white dark:bg-black'
  return (
    <div
      className="absolute left-1/2 top-[14px] flex -translate-x-1/2 gap-2.5"
      style={{ transform: `translateX(-30%) scale(${scared ? 1.2 : 1})` }}
    >
      {[0, 1].map((i) =>
        happy ? (
          <span key={i} className="mt-1 h-[6px] w-[9px] rounded-t-full border-2 border-b-0 border-white dark:border-black" />
        ) : (
          <span
            key={i}
            className={eye}
            style={{
              transform: sleeping ? 'scaleY(0.2)' : undefined,
              animation: sleeping ? undefined : 'blink 4s infinite',
            }}
          />
        ),
      )}
    </div>
  )
}

type MascotState = 'idle' | 'walking' | 'sleeping' | 'waving' | 'running'

type Mascot = {
  id: 'thief' | 'scout'
  x: number
  y: number
  vx: number
  vy: number
  rot: number
  flip: boolean
  dir: 1 | -1
  target: number
  state: MascotState
  timer: number
  speech: string | null
  speechTimer: number
}

const THIEF_LINES = ['Signez le livre d’or !', 'Tu cherches quoi ?', 'Je garde le code 🔒', 'Hello there!']
const SCOUT_LINES = ['Bonne visite !', 'Regarde les projets !', 'Bug repéré… ou pas', 'Coucou !']

function makeMascot(id: Mascot['id'], x: number, target: number): Mascot {
  return {
    id,
    x,
    y: 0,
    vx: 0,
    vy: 0,
    rot: 0,
    flip: false,
    dir: target > x ? 1 : -1,
    target,
    state: 'walking',
    timer: 200,
    speech: null,
    speechTimer: 0,
  }
}

function choose(m: Mascot, w: number) {
  const r = Math.random()
  if (r < 0.15) {
    m.state = 'idle'
    m.timer = rand(100, 200)
  } else if (r < 0.22) {
    m.state = 'sleeping'
    m.timer = rand(150, 300)
  } else if (r < 0.32) {
    m.state = 'waving'
    m.timer = 60
    const nearFab = m.x > w - 300
    say(m, nearFab && Math.random() < 0.6 ? 'Signez le livre d’or !' : pick(m.id === 'thief' ? THIEF_LINES : SCOUT_LINES))
  } else {
    m.state = 'walking'
    m.target = rand(20, w - 70)
    m.timer = 400
  }
}

function say(m: Mascot | undefined, text: string) {
  if (!m) return
  m.speech = text
  m.speechTimer = 90
}

function rand(a: number, b: number) {
  return a + Math.random() * (b - a)
}

function clamp(v: number, a: number, b: number) {
  return Math.min(b, Math.max(a, v))
}

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)]
}
