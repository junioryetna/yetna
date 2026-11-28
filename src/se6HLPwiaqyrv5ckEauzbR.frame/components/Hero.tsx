import React, { useEffect, useMemo, useState } from 'react'
import { Asterisk, Code2 } from 'lucide-react'

import { HERO_PILLS } from '../../shared/portfolio/data'
import { InfoBar } from './InfoBar'
import { PhysicsPills } from './PhysicsPills'
import { CodeText } from './CodeText'

type Props = { name: string; location: string; available: boolean }

export function Hero({ name, location, available }: Props) {
  const [mobile, setMobile] = useState(() => window.innerWidth < 768)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const offsets = useMemo(
    // Mobile floor sits at ~28% of the hero, just above the name (top-[32%]), so the settled pile never covers it
    () => (mobile ? { top: 20, bottom: Math.max(window.innerHeight, 640) * 0.72 } : { top: 30, bottom: Math.max(window.innerHeight, 640) * 0.74 }),
    [mobile],
  )

  const firstName = name.split(' ')[0]?.toUpperCase() ?? ''
  const physics = !reduced
  const drag = physics ? 'inline-block w-max h-max cursor-grab active:cursor-grabbing select-none pointer-events-auto touch-none' : ''
  const base =
    'flex items-center justify-center whitespace-nowrap transition-transform duration-300 ease-out hover:scale-105'
  const text = 'font-bold text-[10px] md:text-[1.1vw] uppercase rounded-full px-4 py-2 md:px-[1.5vw] md:py-[0.7vw]'
  const solid = `${base} ${text} bg-white dark:bg-neutral-900 text-black dark:text-white border-2 border-black dark:border-neutral-700 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.2)]`
  const outline = `${base} ${text} bg-transparent text-black dark:text-white border-2 border-black dark:border-neutral-700 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors`

  const pills = HERO_PILLS.map((p, i) => {
    let inner: React.ReactNode
    if (p.kind === 'icon-light') {
      inner = (
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-xl dark:border-neutral-700 dark:bg-neutral-900 dark:text-white md:h-[4.5vw] md:w-[4.5vw]">
          <Asterisk strokeWidth={3} className="h-6 w-6 md:h-[2vw] md:w-[2vw]" />
        </div>
      )
    } else if (p.kind === 'icon-dark') {
      inner = (
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-black text-white shadow-xl dark:border-transparent dark:bg-white dark:text-black md:h-[4.5vw] md:w-[4.5vw]">
          <Code2 strokeWidth={2.5} className="h-5 w-5 md:h-[1.8vw] md:w-[1.8vw]" />
        </div>
      )
    } else {
      const label = i === 0 ? `${firstName} ✦` : p.label
      inner = <div className={p.kind === 'solid' ? solid : outline}>{label}</div>
    }
    return (
      <div key={i} className={drag}>
        {inner}
      </div>
    )
  })

  return (
    <section id="home" className="relative z-10 flex h-[100svh] min-h-[640px] w-full flex-col items-center justify-end overflow-hidden">
      <div className="absolute bottom-[85px] left-0 z-50 w-full">
        <InfoBar location={location} available={available} />
      </div>

      <div className="pointer-events-none absolute left-0 top-[32%] z-0 flex w-full flex-col items-center md:top-[30%]">
        <h1 className="w-full select-none whitespace-nowrap text-center text-[13vw] font-bold uppercase leading-[0.75] tracking-tighter text-black transition-colors duration-300 dark:text-white">
          {name}
        </h1>
        {!reduced && (
          <div className="mt-5 w-full max-w-[85%] text-[8px] opacity-25 md:mt-8 md:max-w-[80%] md:text-[0.8vw] md:opacity-30">
            <CodeText name={name} />
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 z-10">
        {physics ? (
          <PhysicsPills key={mobile ? 'm' : 'd'} topOffset={offsets.top} bottomOffset={offsets.bottom} startSettled={mobile}>
            {pills}
          </PhysicsPills>
        ) : (
          <div className="absolute inset-x-4 top-[22%] flex flex-wrap items-center justify-center gap-3 md:top-[24%] md:gap-5">
            {pills}
          </div>
        )}
      </div>
    </section>
  )
}
