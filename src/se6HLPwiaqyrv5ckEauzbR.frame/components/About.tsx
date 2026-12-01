import React from 'react'
import { motion } from 'framer-motion'
import {
  Box,
  Briefcase,
  Code2,
  Database,
  Download,
  FileCode2,
  Figma,
  GitBranch,
  Github,
  Gauge,
  Hand,
  KeyRound,
  LayoutTemplate,
  MapPin,
  Network,
  Palette,
  TestTube2,
  Server,
  Smartphone,
  Terminal,
  Wrench,
} from 'lucide-react'

import { ProfileCard } from './ProfileCard'

type Props = { name: string; role: string }

export function About({ name, role }: Props) {
  const handle = name.toLowerCase().replace(/\s+/g, '')
  return (
    <section id="about" className="w-full scroll-mt-20 bg-white px-4 pb-20 pt-12 text-black transition-colors duration-300 dark:bg-black dark:text-white md:pb-32 md:pt-20">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 text-center text-4xl font-bold uppercase tracking-tighter md:mb-12 md:text-left md:text-7xl"
        >
          À propos
        </motion.h2>

        <div className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-6 md:grid-cols-3">
          <BentoCard delay={0.1} className="min-h-[280px] bg-white dark:bg-neutral-900 md:col-span-2 md:min-h-[300px]">
            <div className="space-y-4">
              <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-full bg-black text-white dark:bg-white dark:text-black">
                <Hand className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold uppercase leading-tight md:text-3xl">Salut, moi c’est {name}.</h3>
              <p className="text-xl leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-xl">
                {role} depuis 2024, basé à Logpom, Douala. J’interviens de la maquette à la mise en production, côté
                interface comme côté serveur, sur des applications web et mobiles.
                <br />
                <br />
                Je commence toujours par comprendre l’usage réel : qui utilise l’interface, dans quelles conditions et à
                quelle fréquence. Un projet doit rester compréhensible par la personne qui le reprendra dans un an.
              </p>
              <div className="pt-2">
                <a
                  href={`${import.meta.env.BASE_URL}CV-Julio-Yetna.pdf`}
                  download="CV-Julio-Yetna.pdf"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-black px-6 py-3 text-lg font-bold uppercase tracking-[0.2em] text-white transition-transform duration-150 ease-out hover:scale-105 active:scale-95 dark:bg-white dark:text-black"
                >
                  <span className="absolute inset-0 translate-y-full bg-white/15 transition-transform duration-300 ease-out group-hover:translate-y-0 dark:bg-black/10" />
                  <Download size={14} strokeWidth={2.5} className="relative z-10" />
                  <span className="relative z-10 whitespace-nowrap">Télécharger le CV</span>
                </a>
              </div>
            </div>
          </BentoCard>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto h-[380px] w-full max-w-[300px] cursor-pointer self-center md:col-span-1 md:h-[400px]"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <ProfileCard handle={handle} />
          </motion.div>

          <BentoCard delay={0.3} className="bg-neutral-100 dark:bg-neutral-800 md:col-span-1">
            <div className="flex h-full flex-col justify-between gap-4">
              <div className="flex items-start justify-between">
                <div className="rounded-full border border-black bg-white p-3 shadow-sm dark:border-neutral-500 dark:bg-neutral-900">
                  <Briefcase className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-black bg-black px-2 py-1 text-lg font-bold uppercase text-white dark:border-white dark:bg-white dark:text-black">
                  Freelance
                </span>
              </div>
              <div className="space-y-3">
                <div>
                  <h5 className="mb-1 flex items-center gap-1 text-lg font-bold uppercase text-neutral-500 dark:text-neutral-400">
                    <MapPin className="h-3 w-3" /> Logpom, Douala — Cameroun
                  </h5>
                  <h4 className="text-xl font-bold uppercase leading-tight">Développeur full-stack</h4>
                </div>
                <div className="space-y-1">
                  <p className="text-lg font-bold uppercase text-neutral-400 dark:text-neutral-500">Langues :</p>
                  <div className="flex flex-wrap gap-1">
                    {['Français (natif)', 'Anglais (professionnel)', 'Sur place à Douala', 'À distance'].map((c) => (
                      <span key={c} className="rounded border border-neutral-200 bg-white px-2 py-1 text-lg font-semibold text-neutral-600 dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-300">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="border-t border-neutral-300 pt-2 dark:border-neutral-600">
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-bold">2024</span>
                  <div className="flex flex-col justify-end pb-1">
                    <span className="text-lg font-bold uppercase leading-tight text-blue-800 dark:text-blue-400">En activité depuis</span>
                    <span className="text-lg font-semibold text-neutral-500 dark:text-neutral-400">web & mobile</span>
                  </div>
                </div>
              </div>
            </div>
          </BentoCard>

          <BentoCard delay={0.4} className="md:col-span-2">
            <div className="mb-6 flex items-center gap-3 border-b-2 border-black/10 pb-4 dark:border-white/10 md:mb-8">
              <div className="rounded-lg bg-black p-2 text-white dark:bg-white dark:text-black">
                <Terminal className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight md:text-2xl">Stack technique</h3>
            </div>
            <div className="flex flex-col gap-6">
              {STACK.map((group) => (
                <div key={group.title}>
                  <h4 className="mb-3 text-lg font-bold uppercase tracking-widest text-neutral-400 md:text-lg">{group.title}</h4>
                  <div className="flex flex-wrap gap-2 md:gap-2.5">
                    {group.items.map(([label, Icon]) => (
                      <div
                        key={label}
                        className="flex cursor-default items-center gap-1.5 rounded-md border border-neutral-200 bg-neutral-100 px-3 py-1.5 transition-colors hover:border-black dark:border-neutral-700 dark:bg-neutral-800 dark:hover:border-white"
                      >
                        <Icon size={14} className="opacity-70" />
                        <span className="text-lg font-bold tracking-tight text-neutral-700 dark:text-neutral-300">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard delay={0.5} className="bg-black text-white hover:bg-neutral-900 dark:bg-white dark:text-black dark:hover:bg-neutral-100 md:col-span-3" transitionColors>
            <div className="grid h-full items-center gap-8 md:grid-cols-2">
              <div>
                <h3 className="mb-2 text-2xl font-bold uppercase md:text-3xl">Mon focus</h3>
                <p className="text-xl leading-relaxed text-neutral-400 dark:text-neutral-500">
                  Des composants clairs, typés et testés plutôt que des abstractions prématurées. Et une vraie attention à
                  l’accessibilité et à la performance : navigation au clavier, contrastes suffisants, pages rapides même sur
                  une connexion mobile moyenne.
                </p>
              </div>
              <div className="flex flex-wrap justify-start gap-4 md:justify-end">
                {[
                  ['Interface & API', LayoutTemplate],
                  ['Accessibilité & performance', Gauge],
                ].map(([label, Icon]) => {
                  const I = Icon as typeof Database
                  return (
                    <div
                      key={label as string}
                      className="flex items-center gap-3 rounded-xl border border-neutral-700 bg-neutral-900/50 px-5 py-3 transition-colors duration-300 hover:border-white dark:border-neutral-300 dark:bg-black/5 dark:hover:border-black"
                    >
                      <I className="h-5 w-5" />
                      <span className="whitespace-nowrap text-xl font-bold tracking-wide">{label as string}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}

function BentoCard({
  children,
  className = '',
  delay = 0,
  transitionColors = false,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  transitionColors?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-black p-6 duration-300 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:border-neutral-700 dark:hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] ${
        transitionColors ? 'transition-[box-shadow,background-color]' : 'transition-shadow'
      } ${className}`}
    >
      {children}
    </motion.div>
  )
}

const STACK: { title: string; items: [string, typeof Code2][] }[] = [
  {
    title: 'Interfaces',
    items: [
      ['React', Box],
      ['React Native', Smartphone],
      ['Vue 3', Box],
      ['Nuxt', Box],
      ['React Router', Network],
      ['Expo', Smartphone],
    ],
  },
  {
    title: 'Langages & styles',
    items: [
      ['TypeScript', Code2],
      ['JavaScript', Code2],
      ['HTML', FileCode2],
      ['CSS', FileCode2],
      ['Tailwind CSS', LayoutTemplate],
      ['Sass', Palette],
    ],
  },
  {
    title: 'Back-end & API',
    items: [
      ['Node.js', Server],
      ['Express', Server],
      ['API REST', Network],
      ['JWT', KeyRound],
      ['MySQL', Database],
      ['Prisma', Database],
    ],
  },
  {
    title: 'Design & outillage',
    items: [
      ['Figma', Figma],
      ['Vitest', TestTube2],
      ['Testing Library', TestTube2],
      ['Vite', Wrench],
      ['Git', GitBranch],
      ['CI GitHub Actions', Github],
    ],
  },
]
