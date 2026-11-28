import React, { useEffect, useState } from 'react'
import { ArrowDown } from 'lucide-react'

type Props = { location: string; available: boolean }

export function InfoBar({ location, available }: Props) {
  const [today, setToday] = useState('')

  useEffect(() => {
    const update = () =>
      setToday(
        new Date()
          .toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
          .replace('.', '')
          .toUpperCase(),
      )
    update()
    const id = setInterval(update, 60000)
    return () => clearInterval(id)
  }, [])

  const guidedScroll = () => {
    const target = document.getElementById('contact')
    if (!target) return
    const start = window.scrollY
    const dist = target.getBoundingClientRect().top + window.scrollY - start
    const D = 20000
    let t0: number | null = null
    let stopped = false
    const events = ['wheel', 'touchmove', 'keydown', 'mousedown'] as const
    const cancel = () => {
      stopped = true
      events.forEach((ev) => window.removeEventListener(ev, cancel))
    }
    events.forEach((ev) => window.addEventListener(ev, cancel))
    const step = (now: number) => {
      if (stopped) return
      if (t0 === null) t0 = now
      const p = Math.min((now - t0) / D, 1)
      const eased = -(Math.cos(Math.PI * p) - 1) / 2
      window.scrollTo({ top: start + dist * eased })
      if (p < 1) requestAnimationFrame(step)
      else cancel()
    }
    requestAnimationFrame(step)
  }

  const cell =
    'flex items-center justify-center gap-3 p-4 transition-colors hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black md:justify-start'

  return (
    <div className="relative z-20 w-full border-y-2 border-black bg-white text-xs uppercase tracking-wider text-black transition-colors duration-300 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white md:text-sm">
      <div className="grid grid-cols-2 divide-x-2 divide-black dark:divide-neutral-700 md:grid-cols-4">
        <div className={`${cell} cursor-default whitespace-nowrap`}>
          <span className="relative flex h-3 w-3">
            {available && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />}
            <span className={`relative inline-flex h-3 w-3 rounded-full ${available ? 'bg-green-500' : 'bg-neutral-400'}`} />
          </span>
          <span className="font-bold">{available ? 'Disponible' : 'En mission'}</span>
        </div>
        <div className={`${cell} cursor-default whitespace-nowrap`}>Basé à {location}</div>
        <div className={`${cell} cursor-default whitespace-nowrap border-t-2 border-black dark:border-neutral-700 md:border-t-0`}>
          <span className="font-bold">Aujourd’hui :</span>
          <span>{today || '…'}</span>
        </div>
        <button
          onClick={guidedScroll}
          className={`${cell} animate-pulse cursor-pointer whitespace-nowrap border-t-2 border-black uppercase dark:border-neutral-700 md:justify-center md:border-t-0`}
        >
          <span>Défiler</span>
          <ArrowDown size={16} />
        </button>
      </div>
    </div>
  )
}
