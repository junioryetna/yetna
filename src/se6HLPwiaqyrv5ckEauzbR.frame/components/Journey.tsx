import React, { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { Briefcase, Code2, GraduationCap, MapPin, Server, X } from 'lucide-react'

import { IMAGES, JOURNEY, type Step } from '../../shared/portfolio/data'
import { useIsDark } from '../../shared/portfolio/useIsDark'
import { Folder } from './Folder'

const ICONS = { code: Code2, server: Server, briefcase: Briefcase, graduation: GraduationCap }

export function Journey() {
  const ref = useRef<HTMLElement>(null)
  const [lightbox, setLightbox] = useState<string | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end end'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  return (
    <section id="journey" ref={ref} className="relative w-full scroll-mt-20 overflow-hidden bg-white py-16 text-black transition-colors duration-300 dark:bg-black dark:text-white md:py-32">
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 px-4 text-center md:mb-24"
        >
          <h2 className="relative mb-4 inline-block text-4xl font-bold uppercase tracking-tighter md:text-8xl">
            Mon parcours
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-2 left-0 -z-10 h-3 w-full origin-left bg-black/10 dark:bg-white/15"
            />
          </h2>
          <p className="mx-auto max-w-xl text-sm font-medium text-neutral-500 md:text-lg">
            Comprendre le besoin, livrer une application qui tient dans le temps.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute bottom-0 left-[27px] top-0 w-[2px] rounded-full bg-neutral-100 dark:bg-neutral-800 md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute bottom-0 left-[27px] top-0 z-10 w-[2px] bg-black dark:bg-white md:left-1/2 md:-translate-x-1/2"
          >
            <div className="absolute bottom-0 left-1/2 h-6 w-1.5 -translate-x-1/2 rounded-full bg-black dark:bg-white" />
          </motion.div>

          <div className="space-y-16 md:space-y-20">
            {JOURNEY.map((step, i) => (
              <JourneyStep key={step.year + step.role} step={step} index={i} progress={scrollYProgress} onImage={setLightbox} />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[999] flex cursor-zoom-out items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <button aria-label="Fermer" onClick={() => setLightbox(null)} className="absolute right-6 top-24 rounded-full border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-white hover:text-black">
              <X className="h-5 w-5" />
            </button>
            <motion.img
              src={lightbox}
              alt="Photo du projet"
              initial={{ scale: 0.96, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 30 }}
              transition={{ type: 'spring', damping: 28, stiffness: 350 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[80vh] max-w-[95vw] rounded-2xl object-contain md:max-w-[70vw]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function JourneyStep({
  step,
  index,
  progress,
  onImage,
}: {
  step: Step
  index: number
  progress: MotionValue<number>
  onImage: (src: string) => void
}) {
  const even = index % 2 === 0
  const ref = useRef<HTMLDivElement>(null)
  const active = useInView(ref, { margin: '-30% 0px -30% 0px' })
  const [hover, setHover] = useState(false)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 150, damping: 20 })
  const sy = useSpring(my, { stiffness: 150, damping: 20 })
  const rotateX = useTransform(sy, [-0.5, 0.5], ['5deg', '-5deg'])
  const rotateY = useTransform(sx, [-0.5, 0.5], ['-5deg', '5deg'])
  const seg = 1 / JOURNEY.length
  const yearY = useTransform(progress, [seg * index, seg * (index + 1) + 0.1], [20, -20])
  const Icon = ICONS[step.icon]
  const dark = useIsDark()
  const folderColor = dark ? (active ? '#ffffff' : '#737373') : active ? '#000000' : '#a3a3a3'
  const photos = [IMAGES.team, IMAGES.dashboard, IMAGES.restaurant]

  return (
    <div ref={ref} className={`relative flex flex-col items-center gap-8 md:flex-row md:items-stretch md:gap-0 ${even ? 'md:flex-row-reverse' : ''}`}>
      <div className={`z-20 w-full flex-1 pl-14 md:w-1/2 md:pl-0 ${even ? 'md:pl-12 lg:pl-16' : 'md:pr-12 lg:pr-16'}`} style={{ perspective: 1500 }}>
        <motion.div
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            mx.set((e.clientX - r.left) / r.width - 0.5)
            my.set((e.clientY - r.top) / r.height - 0.5)
          }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => {
            setHover(false)
            mx.set(0)
            my.set(0)
          }}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          initial={{ opacity: 0, x: even ? 30 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="group relative cursor-default rounded-xl border-2 border-black bg-white p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-[box-shadow,border-color] duration-300 ease-out hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] dark:hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.1)] md:p-8"
        >
          <div style={{ transform: 'translateZ(20px)' }}>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-black px-3 py-1 text-[10px] font-bold tracking-widest text-white dark:bg-white dark:text-black md:hidden">{step.year}</span>
              <span className="w-max rounded-full bg-neutral-900 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-white dark:bg-neutral-700">{step.type}</span>
            </div>
            <div className="mb-4 flex flex-col gap-1.5">
              <h3 className="mt-1 text-xl font-bold uppercase leading-tight md:text-2xl">{step.role}</h3>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wide text-neutral-500">
                <MapPin className="h-3 w-3" /> <span>{step.company}</span>
              </div>
            </div>
            <p className="mb-6 text-xs font-medium leading-relaxed text-neutral-600 dark:text-neutral-400">{step.description}</p>
            <div className="flex flex-wrap gap-2 border-t border-black/10 pt-4 dark:border-white/10">
              {step.skills.map((s) => (
                <span
                  key={s}
                  className="cursor-default rounded border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[9px] font-bold uppercase text-neutral-600 transition-colors duration-200 hover:border-black hover:bg-black hover:text-white dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:border-white dark:hover:bg-white dark:hover:text-black"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute left-[27px] top-8 z-30 flex h-6 w-6 -translate-x-1/2 items-center justify-center md:left-1/2 md:top-1/2 md:-translate-y-1/2">
        {!active && (
          <motion.div
            animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-neutral-300"
          />
        )}
        <motion.div
          animate={{
            scale: active ? 1.2 : 1,
            backgroundColor: active && hover ? 'var(--dot-active)' : 'var(--dot-bg)',
            borderColor: active ? 'var(--dot-border-active)' : 'var(--dot-border)',
          }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative z-10 h-3 w-3 rounded-full border-2"
        />
      </div>

      <div className={`z-10 flex w-full flex-1 flex-col items-center justify-center pb-4 md:w-1/2 md:pb-0 ${even ? 'md:items-start md:pr-12 lg:pr-16' : 'md:items-end md:pl-12 lg:pl-16'}`}>
        <div className="relative flex w-full flex-col items-center" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <motion.div style={{ y: yearY }} className="relative mb-4 cursor-default">
            <span
              className="inline-block select-none text-6xl font-bold leading-none md:text-[100px]"
              style={{
                WebkitTextStroke: active ? '2px var(--year-stroke)' : '1px var(--year-stroke-dim)',
                color: 'transparent',
                opacity: active ? 1 : 0.25,
                transform: hover ? 'scale(1.05) translateY(-8px)' : 'scale(1) translateY(0)',
                letterSpacing: hover ? '0.05em' : 'normal',
                transition: 'opacity 0.3s ease-out, transform 0.3s cubic-bezier(0.23,1,0.32,1), letter-spacing 0.3s ease-out',
              }}
            >
              {step.year}
            </span>
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ perspective: 1000 }}>
              <motion.div
                animate={{ y: active ? 0 : 10, opacity: active ? 1 : 0, rotateX: hover ? 20 : 0, scale: hover ? 1.1 : 1 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="rounded-xl bg-black p-3 text-white shadow-[4px_4px_0px_0px_rgba(200,200,200,0.4)] dark:bg-white dark:text-black dark:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]"
              >
                <Icon className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.5} />
              </motion.div>
            </div>
          </motion.div>

          <div className="z-20 flex flex-col items-center">
            <Folder
              color={folderColor}
              forceClose={!active}
              items={photos.map((src) => (
                <button
                  key={src}
                  onClick={(e) => {
                    e.stopPropagation()
                    onImage(src)
                  }}
                  className="group/img relative block h-full w-full cursor-zoom-in"
                  aria-label="Agrandir la photo"
                >
                  <img src={src} alt="" className="h-full w-full object-cover grayscale transition-[filter] duration-300 ease-out group-hover/img:grayscale-0" />
                </button>
              ))}
            />
            <div className="mt-5 flex flex-col items-center gap-1 transition-opacity duration-300" style={{ opacity: active ? 1 : 0.5 }}>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Archives</span>
              <div className="h-[1px] w-8 bg-black/20 dark:bg-white/20" />
              <span className="text-[9px] font-bold text-neutral-400 md:hidden">Touchez pour ouvrir</span>
              <span className="hidden text-[9px] font-bold text-neutral-400 md:inline">Cliquer le dossier</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
