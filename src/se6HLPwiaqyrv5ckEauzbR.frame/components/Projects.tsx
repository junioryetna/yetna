import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, FileText, X } from 'lucide-react'

import { PROJECTS, type Project } from '../../shared/portfolio/data'
import { audioSystem } from '../../shared/portfolio/audio'

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const openCase = (p: Project | null) => {
    audioSystem.play('swoosh-1', 0.5)
    setOpen(p)
  }

  return (
    <section id="projects" className="relative w-full scroll-mt-20 overflow-hidden bg-black py-12 text-white transition-colors duration-300 dark:bg-white dark:text-black md:py-32">
      <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl font-bold uppercase tracking-tighter md:text-7xl"
          >
            Projets
            <br />
            choisis
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md text-left text-sm text-neutral-400 dark:text-neutral-500 md:text-right md:text-base"
          >
            Des produits utiles avant d’être jolis : des données justes, de l’automatisation, et une expérience qui ne
            fait pas réfléchir.
          </motion.p>
        </div>

        <div className="flex flex-col gap-16 md:gap-24">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} onOpen={() => openCase(p)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={() => openCase(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 pt-24 backdrop-blur-sm dark:bg-white/80 md:pt-32"
          >
            <motion.div
              initial={{ y: 50, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', bounce: 0.3, duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[80vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-neutral-800 bg-neutral-900 text-white shadow-2xl"
            >
              <button
                onClick={() => openCase(null)}
                aria-label="Fermer"
                className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/40 p-2 text-white backdrop-blur-md transition-[transform,background-color,color] duration-150 ease-out hover:scale-110 hover:bg-white hover:text-black md:right-6 md:top-6"
              >
                <X size={20} strokeWidth={2.5} />
              </button>
              <div className="relative h-48 w-full border-b border-neutral-800 bg-black md:h-64">
                <img src={open.image} alt={open.title} className="h-full w-full object-cover opacity-50" />
                <div className="absolute bottom-6 left-6 right-16 md:left-10">
                  <span className="mb-3 inline-block rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black">
                    Étude de cas
                  </span>
                  <h3 className="text-2xl font-bold uppercase leading-tight md:text-4xl">{open.title}</h3>
                </div>
              </div>
              <div className="space-y-8 p-6 text-neutral-300 md:p-10">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div className="space-y-3">
                    <h4 className="flex items-center gap-2 text-lg font-bold uppercase tracking-wider text-white">
                      <span className="h-2 w-2 rounded-full bg-red-500" /> Le problème
                    </h4>
                    <p className="text-sm leading-relaxed">{open.caseStudy.problem}</p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="flex items-center gap-2 text-lg font-bold uppercase tracking-wider text-white">
                      <span className="h-2 w-2 rounded-full bg-green-500" /> La solution
                    </h4>
                    <p className="text-sm leading-relaxed">{open.caseStudy.solution}</p>
                  </div>
                </div>
                <div className="h-px w-full bg-neutral-800" />
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                  <div className="space-y-3 md:col-span-2">
                    <h4 className="text-lg font-bold uppercase tracking-wider text-white">Contexte</h4>
                    <p className="text-sm leading-relaxed">{open.caseStudy.context}</p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-lg font-bold uppercase tracking-wider text-white">Fonctionnalités</h4>
                    <ul className="space-y-2 text-sm">
                      {open.caseStudy.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <span className="mt-0.5 text-white">▹</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 border-t border-neutral-800 pt-6">
                  {open.demo ? (
                    <a
                      href={open.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition-[transform,background-color] duration-150 ease-out hover:scale-105 hover:bg-neutral-300 active:scale-95"
                    >
                      Visiter le site <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <span className="flex cursor-not-allowed items-center gap-2 rounded border border-neutral-700 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-neutral-400">
                      Visiter le site <ArrowUpRight size={14} />
                    </span>
                  )}
                  {!open.demo && <span className="text-xs text-neutral-400">Lien bientôt disponible</span>}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function ProjectRow({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 150, damping: 20 })
  const sy = useSpring(my, { stiffness: 150, damping: 20 })
  const rotateX = useTransform(sy, [-0.5, 0.5], ['5deg', '-5deg'])
  const rotateY = useTransform(sx, [-0.5, 0.5], ['-5deg', '5deg'])

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: 0.05 * index, ease: [0.16, 1, 0.3, 1] }}
      className="group grid grid-cols-1 items-center gap-8 border-t border-neutral-800 pt-8 dark:border-neutral-200 md:grid-cols-12 md:gap-12 md:pt-12"
    >
      <div className="order-2 flex flex-col gap-6 md:order-1 md:col-span-5 md:gap-8">
        <div>
          <span className="mb-3 inline-block rounded-full border border-neutral-700 bg-neutral-900/50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-neutral-400 dark:border-neutral-300 dark:bg-neutral-100/50 dark:text-neutral-600 md:mb-4">
            {project.category}
          </span>
          <h3 className="text-3xl font-bold uppercase leading-tight text-white transition-colors duration-300 group-hover:text-neutral-300 dark:text-black dark:group-hover:text-neutral-600 md:text-5xl">
            {project.title}
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-neutral-400 dark:text-neutral-500">{project.description}</p>
        <div className="grid grid-cols-3 gap-4 border-l-2 border-neutral-800 pl-4 dark:border-neutral-200">
          {project.stats.map((s) => (
            <div key={s.label} className="min-w-0">
              <p className="text-lg font-bold text-white dark:text-black md:text-xl">{s.value}</p>
              <p className="text-[9px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 md:text-[10px]">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="rounded border border-neutral-800 bg-neutral-900 px-3 py-2 text-[10px] font-bold text-neutral-300 dark:border-neutral-200 dark:bg-neutral-100 dark:text-neutral-700">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-6 pt-4">
          <button onClick={onOpen} className="group/btn relative flex items-center gap-2 overflow-hidden pb-1 text-sm font-bold text-white dark:text-black">
            <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-white transition-transform duration-300 ease-out group-hover/btn:scale-x-100 dark:bg-black" />
            <FileText className="h-4 w-4" /> Lire l’étude de cas
          </button>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition-[transform,background-color] duration-150 ease-out hover:scale-105 hover:bg-neutral-300 dark:bg-black dark:text-white dark:hover:bg-neutral-700"
            >
              Voir le site <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>

      <div className="order-1 md:order-2 md:col-span-7" style={{ perspective: 1000 }}>
        <motion.div
          onClick={onOpen}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            mx.set((e.clientX - r.left) / r.width - 0.5)
            my.set((e.clientY - r.top) / r.height - 0.5)
          }}
          onMouseLeave={() => {
            mx.set(0)
            my.set(0)
          }}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative block aspect-video w-full cursor-pointer rounded-2xl border border-neutral-800 bg-neutral-900 shadow-2xl transition-colors group-hover:border-neutral-500 dark:border-neutral-200 dark:bg-neutral-100"
        >
          <img src={project.image} alt={project.title} loading="lazy" className="absolute inset-0 h-full w-full rounded-2xl object-cover" />
          <div className="absolute inset-0 rounded-2xl bg-black/40 transition-colors duration-300 group-hover:bg-black/10" />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center" style={{ transform: 'translateZ(50px)' }}>
            <div className="flex scale-95 items-center gap-2 rounded-full bg-white/90 px-6 py-3 text-xs font-bold uppercase tracking-widest text-black opacity-0 shadow-2xl backdrop-blur-sm transition-[opacity,transform] duration-200 ease-out group-hover:scale-100 group-hover:opacity-100">
              <FileText className="h-4 w-4" /> Voir l’étude de cas
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
