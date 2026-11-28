import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NotebookPen, Pin, Send, Terminal, X } from 'lucide-react'

import { GUESTBOOK, type GuestMessage } from '../../shared/portfolio/data'
import { audioSystem } from '../../shared/portfolio/audio'

export function Guestbook() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<GuestMessage[]>(GUESTBOOK)
  const [draft, setDraft] = useState('')

  useEffect(() => {
    const onOpen = () => setOpen(true)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('open-guestbook', onOpen)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('open-guestbook', onOpen)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const close = () => {
    audioSystem.play('click', 0.4)
    setOpen(false)
  }

  const post = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    audioSystem.play('click', 0.5)
    setMessages((m) => [{ id: String(Date.now()), name: 'Vous', date: 'à l’instant', message: draft.trim() }, ...m])
    setDraft('')
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        className="fixed bottom-16 right-3 z-[90] sm:bottom-8 sm:right-8"
      >
        <button
          onClick={() => {
            audioSystem.play('click', 0.5)
            setOpen(true)
          }}
          aria-label="Ouvrir le livre d’or"
          className="group flex select-none items-center gap-1.5 rounded-full border-2 border-black bg-white px-3 py-1.5 text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] dark:border-white dark:bg-neutral-900 dark:text-white dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.25)] sm:gap-2 sm:px-5 sm:py-3 sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <NotebookPen className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:rotate-6 sm:h-4 sm:w-4" />
          <span className="whitespace-nowrap text-[11px] font-bold tracking-tight sm:text-sm">Livre d’or</span>
          <span className="rounded-md border border-neutral-300 bg-neutral-100 px-1.5 text-[10px] font-bold text-neutral-800 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 sm:text-xs">
            {messages.length}
          </span>
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[110] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={close}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              aria-hidden
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 320 }}
              className="relative z-[120] flex h-full w-full max-w-full flex-col overflow-hidden border-l-2 border-black bg-white text-black shadow-2xl dark:border-neutral-800 dark:bg-neutral-950 dark:text-white sm:w-[480px] md:w-[520px]"
            >
              <div className="flex shrink-0 items-center justify-between border-b-2 border-black bg-neutral-100 px-5 py-4 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white dark:bg-white dark:text-black">
                    <Terminal className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold tracking-tight">~/livre-d-or.log</span>
                      <span className="rounded border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
                        Live
                      </span>
                    </div>
                    <p className="text-[10px] text-neutral-500">{messages.length} messages</p>
                  </div>
                </div>
                <button
                  onClick={close}
                  className="flex items-center gap-1.5 rounded-lg border-2 border-black bg-white px-3 py-1.5 text-xs font-bold shadow-[2px_2px_0px_0px_#000] transition-[transform,box-shadow] duration-100 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none dark:border-neutral-700 dark:bg-neutral-800 dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)]"
                >
                  <span className="hidden text-[10px] text-neutral-500 sm:inline">ÉCHAP</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <form onSubmit={post} className="shrink-0 border-b-2 border-black p-5 dark:border-neutral-800">
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-neutral-500">Laissez une trace</label>
                <div className="flex gap-2">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Un mot sympa, un retour, un bonjour…"
                    className="min-w-0 flex-1 rounded-lg border-2 border-black bg-white px-3 py-2.5 text-sm focus:outline-none dark:border-neutral-700 dark:bg-neutral-900"
                  />
                  <button
                    type="submit"
                    aria-label="Publier"
                    className="flex shrink-0 items-center justify-center rounded-lg border-2 border-black bg-black px-4 text-white transition-transform duration-100 active:scale-95 dark:border-white dark:bg-white dark:text-black"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>

              <ul className="flex-1 space-y-3 overflow-y-auto p-5">
                <AnimatePresence initial={false}>
                  {messages.map((m) => (
                    <motion.li
                      key={m.id}
                      layout
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                      className="rounded-xl border-2 border-black bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900"
                    >
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black text-[11px] font-bold text-white dark:bg-white dark:text-black">
                            {m.name[0]}
                          </div>
                          <span className="truncate text-sm font-bold">{m.name}</span>
                          {m.pinned && (
                            <span className="flex items-center gap-1 rounded bg-neutral-100 px-1.5 py-0.5 text-[9px] font-bold uppercase text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                              <Pin className="h-2.5 w-2.5" /> Épinglé
                            </span>
                          )}
                        </div>
                        <span className="shrink-0 text-[10px] text-neutral-500">{m.date}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">{m.message}</p>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
