import React, { useEffect, useRef, useState } from 'react'
import Matter from 'matter-js'

import { audioSystem } from '../../shared/portfolio/audio'

type Props = {
  children: React.ReactNode
  topOffset: number
  bottomOffset: number
  startSettled: boolean
}

const SETTLED = [
  { x: 0.26, dy: 20, angle: 0 },
  { x: 0.72, dy: 104, angle: 0.16 },
  { x: 0.62, dy: 26, angle: 0 },
  { x: 0.22, dy: 72, angle: 0 },
  { x: 0.4, dy: 64, angle: 0.24 },
  { x: 0.08, dy: 18, angle: 0 },
  { x: 0.7, dy: 66, angle: 0 },
]

export function PhysicsPills({ children, topOffset, bottomOffset, startSettled }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const container = ref.current
    if (!container) return
    const { Engine, World, Bodies, Mouse, MouseConstraint, Runner, Events, Query } = Matter
    let engine: Matter.Engine | null = null
    let runner: Matter.Runner | null = null
    let raf = 0
    let visible = true
    let io: IntersectionObserver | null = null
    let onTouchStart: ((e: TouchEvent) => void) | null = null
    let onTouchMove: ((e: TouchEvent) => void) | null = null
    let onTouchEnd: ((e: TouchEvent) => void) | null = null

    const timer = window.setTimeout(() => {
      engine = Engine.create()
      engine.gravity.y = 1
      const W = container.clientWidth || window.innerWidth
      const H = container.clientHeight || window.innerHeight
      const floor = H - bottomOffset
      const wall = { isStatic: true }
      World.add(engine.world, [
        Bodies.rectangle(W / 2, floor + 1000, W + 4000, 2000, wall),
        Bodies.rectangle(W / 2, topOffset - 1000, W + 4000, 2000, wall),
        Bodies.rectangle(-1000, H / 2, 2000, H * 10, wall),
        Bodies.rectangle(W + 1000, H / 2, 2000, H * 10, wall),
      ])

      const nodes = Array.from(container.children) as HTMLElement[]
      const bodies = nodes.map((node, i) => {
        const r = node.getBoundingClientRect()
        const s = SETTLED[i] ?? { x: 0.5, dy: r.height / 2, angle: 0 }
        const x = startSettled
          ? Math.min(Math.max(s.x * W, r.width / 2 + 8), W - r.width / 2 - 8)
          : Math.random() * (W - 100) + 50
        const y = startSettled ? Math.max(topOffset + r.height / 2, floor - s.dy - r.height / 2) : -(Math.random() * 800) - 100
        return Bodies.rectangle(x, y, r.width, r.height, {
          restitution: 0.6,
          friction: 0.3,
          frictionAir: 0.05,
          angle: startSettled ? s.angle : (Math.random() - 0.5) * 0.5,
        })
      })
      World.add(engine.world, bodies)

      const mouse = Mouse.create(container)
      const m = mouse as unknown as Record<string, EventListener>
      container.removeEventListener('touchstart', m.touchstart)
      container.removeEventListener('touchmove', m.touchmove)
      container.removeEventListener('touchend', m.touchend)
      const mc = MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2, render: { visible: false } } as Matter.IConstraintDefinition })
      onTouchStart = (e) => {
        const t = e.touches[0]
        const rect = container.getBoundingClientRect()
        if (Query.point(bodies, { x: t.clientX - rect.left, y: t.clientY - rect.top }).length > 0) m.touchstart(e)
      }
      onTouchMove = (e) => {
        if (mc.body) {
          if (e.cancelable) e.preventDefault()
          m.touchmove(e)
        }
      }
      onTouchEnd = (e) => m.touchend(e)
      container.addEventListener('touchstart', onTouchStart, { passive: true })
      container.addEventListener('touchmove', onTouchMove, { passive: false })
      container.addEventListener('touchend', onTouchEnd, { passive: true })
      World.add(engine.world, mc)

      Events.on(engine, 'collisionStart', (ev) => {
        for (const pair of ev.pairs) {
          const a = pair.bodyA.velocity
          const b = pair.bodyB.velocity
          const v = Math.hypot(a.x - b.x, a.y - b.y)
          if (v > 3) audioSystem.play('swoosh-2', Math.min(v / 15, 0.4))
        }
      })

      io = new IntersectionObserver((entries) => (visible = entries[0].isIntersecting), { threshold: 0.01 })
      io.observe(container)

      runner = Runner.create()
      Runner.run(runner, engine)

      const loop = () => {
        if (visible) {
          bodies.forEach((body, i) => {
            const n = nodes[i]
            if (!n) return
            n.style.position = 'absolute'
            n.style.left = '0'
            n.style.top = '0'
            n.style.transform = `translate3d(${body.position.x - n.offsetWidth / 2}px, ${body.position.y - n.offsetHeight / 2}px, 0) rotate(${body.angle}rad)`
          })
        }
        raf = requestAnimationFrame(loop)
      }
      loop()
      setReady(true)
    }, 100)

    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
      if (runner) Runner.stop(runner)
      if (engine) {
        World.clear(engine.world, false)
        Engine.clear(engine)
      }
      io?.disconnect()
      if (onTouchStart) container.removeEventListener('touchstart', onTouchStart)
      if (onTouchMove) container.removeEventListener('touchmove', onTouchMove)
      if (onTouchEnd) container.removeEventListener('touchend', onTouchEnd)
    }
  }, [topOffset, bottomOffset, startSettled])

  return (
    <div
      ref={ref}
      className="relative h-full w-full overflow-hidden"
      style={{ opacity: ready ? 1 : 0, transition: 'opacity 0.3s ease-out', touchAction: 'pan-y' }}
    >
      {children}
    </div>
  )
}
