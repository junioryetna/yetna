import React, { useEffect, useState } from 'react'
import { Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react'

import { audioSystem } from '../../shared/portfolio/audio'

const LINKS = [
  { name: 'Accueil', href: '#home' },
  { name: 'À propos', href: '#about' },
  { name: 'Projets', href: '#projects' },
  { name: 'Parcours', href: '#journey' },
  { name: "Livre d'or", href: '#guestbook' },
  { name: 'Contact', href: '#contact' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [muted, setMuted] = useState(() => audioSystem.isMuted())
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => audioSystem.onChange(setMuted), [])

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    setOpen(false)
    audioSystem.play('click', 0.5)
    if (href === '#guestbook') {
      window.dispatchEvent(new CustomEvent('open-guestbook'))
      return
    }
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleTheme = (e: React.MouseEvent) => {
    audioSystem.play('click', 0.5)
    const goingLight = dark
    const apply = () => {
      document.documentElement.classList.toggle('dark', !goingLight)
      setDark(!goingLight)
    }
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!doc.startViewTransition || reduce) {
      apply()
      return
    }
    const x = e.clientX
    const y = e.clientY
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    doc.startViewTransition(apply).ready.then(() => {
      const clip = [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`]
      document.documentElement.animate(
        { clipPath: goingLight ? clip.reverse() : clip },
        {
          duration: 500,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          pseudoElement: goingLight ? '::view-transition-old(root)' : '::view-transition-new(root)',
        },
      )
    })
  }

  const toggleSound = () => {
    if (muted) {
      audioSystem.setMuted(false)
      audioSystem.play('click', 0.5)
    } else {
      audioSystem.play('click', 0.4)
      audioSystem.setMuted(true)
    }
  }

  const iconButton =
    'rounded-full border border-neutral-200 bg-neutral-100 p-2.5 text-black transition-colors hover:bg-neutral-200 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800'

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-sm transition-colors duration-300 dark:border-neutral-800 dark:bg-black/95">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a
          href="#home"
          onClick={(e) => go(e, '#home')}
          onMouseEnter={() => audioSystem.play('hover', 0.1)}
          className="z-20 flex h-10 w-10 items-center justify-center rounded-xl bg-black text-lg font-bold tracking-tighter text-white dark:bg-white dark:text-black"
          aria-label="Retour en haut"
        >
          AM
        </a>

        <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-6 lg:flex xl:gap-8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              onMouseEnter={() => audioSystem.play('hover', 0.1)}
              className="whitespace-nowrap text-sm font-bold uppercase tracking-widest text-black transition-colors hover:text-neutral-500 dark:text-white"
            >
              {l.name}
            </a>
          ))}
        </div>

        <div className="z-20 flex items-center gap-2 md:gap-3">
          <button
            onClick={toggleSound}
            onMouseEnter={() => !muted && audioSystem.play('hover', 0.1)}
            className={iconButton}
            aria-label={muted ? 'Activer le son' : 'Couper le son'}
          >
            {muted ? <VolumeX size={18} className="text-neutral-400" /> : <Volume2 size={18} />}
          </button>
          <button
            onClick={toggleTheme}
            onMouseEnter={() => audioSystem.play('hover', 0.1)}
            className={iconButton}
            aria-label="Changer de thème"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => {
              audioSystem.play('click', 0.5)
              setOpen(!open)
            }}
            className="rounded-full p-2 text-black transition-colors hover:bg-neutral-100 dark:text-white dark:hover:bg-neutral-900 lg:hidden"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute left-0 top-20 flex w-full flex-col gap-1 border-b border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-black lg:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className="border-b border-neutral-100 py-3 text-lg font-bold uppercase tracking-tighter text-black transition-colors hover:text-neutral-500 dark:border-neutral-900 dark:text-white"
            >
              {l.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
