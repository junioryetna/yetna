import React, { useEffect, useRef } from 'react'

import { IMAGES } from '../../shared/portfolio/data'

const clamp = (v: number, min = 0, max = 100) => Math.min(Math.max(v, min), max)
const round = (v: number) => parseFloat(v.toFixed(3))
const remap = (v: number, a: number, b: number, c: number, d: number) => round(c + ((d - c) * (v - a)) / (b - a))

export function ProfileCard({ handle }: { handle: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const shellRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const shell = shellRef.current
    if (!wrap || !shell) return
    let running = false
    let cx = 0
    let cy = 0
    let tx = 0
    let ty = 0
    let raf = 0

    const apply = (x: number, y: number) => {
      const px = clamp((100 / (shell.clientWidth || 1)) * x)
      const py = clamp((100 / (shell.clientHeight || 1)) * y)
      const dx = px - 50
      const dy = py - 50
      const vars: Record<string, string> = {
        '--pointer-x': `${px}%`,
        '--pointer-y': `${py}%`,
        '--background-x': `${remap(px, 0, 100, 35, 65)}%`,
        '--background-y': `${remap(py, 0, 100, 35, 65)}%`,
        '--pointer-from-top': `${py / 100}`,
        '--pointer-from-left': `${px / 100}`,
        '--rotate-x': `${round(-(dx / 5))}deg`,
        '--rotate-y': `${round(dy / 4)}deg`,
      }
      for (const [k, v] of Object.entries(vars)) wrap.style.setProperty(k, v)
    }

    const step = () => {
      cx += (tx - cx) * 0.1
      cy += (ty - cy) * 0.1
      apply(cx, cy)
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) raf = requestAnimationFrame(step)
      else running = false
    }
    const setTarget = (x: number, y: number) => {
      tx = x
      ty = y
      if (!running) {
        running = true
        raf = requestAnimationFrame(step)
      }
    }
    const center = () => setTarget(shell.clientWidth / 2, shell.clientHeight / 2)
    const onMove = (e: PointerEvent) => {
      const r = shell.getBoundingClientRect()
      setTarget(e.clientX - r.left, e.clientY - r.top)
    }
    cx = shell.clientWidth / 2
    cy = shell.clientHeight / 2
    apply(cx, cy)
    shell.addEventListener('pointermove', onMove)
    shell.addEventListener('pointerleave', center)
    return () => {
      cancelAnimationFrame(raf)
      shell.removeEventListener('pointermove', onMove)
      shell.removeEventListener('pointerleave', center)
    }
  }, [])

  return (
    <div ref={wrapRef} className="pc-card-wrapper">
      <div ref={shellRef} className="relative z-[1] h-full w-full">
        <section className="pc-card">
          <img src={IMAGES.portrait} alt="Portrait de Julio Yetna" className="absolute inset-0 h-full w-full object-cover object-top" />
          <div
            className="absolute inset-0 z-[2] mix-blend-color"
            style={{ backgroundImage: 'linear-gradient(145deg,#60496e55 0%,#71C4FF33 100%)' }}
          />
          <div className="pc-shine" />
          <div className="absolute inset-x-5 bottom-5 z-10 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/70 px-3.5 py-3 backdrop-blur-md">
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="truncate text-sm font-bold tracking-wide text-white">@{handle}</span>
              <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> En ligne
              </span>
            </div>
            <button className="shrink-0 rounded-md border border-white bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-black transition-[transform,background-color] duration-150 ease-out hover:scale-105 hover:bg-neutral-300 active:scale-95">
              Me recruter
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
