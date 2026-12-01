import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Github, Instagram, Linkedin, Mail, Phone, Send, type LucideIcon } from 'lucide-react'
import emailjs from '@emailjs/browser'

type Props = {
  email: string
  location: string
  name: string
  linkedin?: string
  instagram?: string
  github?: string
}

export function Contact({ email, location, name, linkedin, instagram, github }: Props) {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [sendError, setSendError] = useState('')

  const copy = () => {
    navigator.clipboard?.writeText(email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget as HTMLFormElement)
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    const senderName = String(formData.get('name') ?? '').trim()
    const senderEmail = String(formData.get('senderEmail') ?? '').trim()
    const subject = String(formData.get('subject') ?? 'Question générale').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!serviceId || !templateId || !publicKey) {
      setSendError('Configuration EmailJS incomplète : ajoutez le Service ID et le Template ID dans .env.local, puis redémarrez Vite.')
      setStatus('error')
      return
    }

    setStatus('sending')
    setSendError('')

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: String(formData.get('name') ?? '').trim(),
          reply_to: String(formData.get('senderEmail') ?? '').trim(),
          subject: String(formData.get('subject') ?? 'Question générale').trim(),
          message: String(formData.get('message') ?? '').trim(),
        },
        { publicKey },
      )
      setStatus('success')
    } catch {
      setSendError('EmailJS n’a pas pu envoyer le message. Vérifiez sa configuration puis réessayez.')
      setStatus('error')
    }
  }

  const field =
    'w-full rounded-lg border border-neutral-800 bg-black p-4 text-white transition-colors placeholder:text-neutral-600 focus:border-white focus:outline-none dark:border-neutral-200 dark:bg-white dark:text-black dark:placeholder:text-neutral-400 dark:focus:border-black'

  return (
    <section id="contact" className="relative w-full scroll-mt-20 overflow-hidden bg-black py-24 text-white transition-colors duration-300 dark:bg-white dark:text-black md:py-32">
      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <div className="mb-24 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 text-5xl font-bold uppercase tracking-tighter md:text-7xl"
            >
              Lançons
              <br />
              un projet
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mb-12 max-w-md text-xl text-neutral-400 dark:text-neutral-500"
            >
              Décrivez votre besoin en quelques lignes : contexte, échéance et stack envisagée. Je réponds sous 48 heures
              ouvrées.
            </motion.p>

            <div className="mb-10">
              <p className="mb-4 text-lg font-bold uppercase tracking-wider text-neutral-500">E-mail direct</p>
              <button
                onClick={copy}
                aria-label="Copier l’adresse e-mail"
                className="group flex w-full items-center gap-4 rounded-xl border border-neutral-800 bg-neutral-900/50 px-6 py-4 transition-colors hover:border-neutral-700 hover:bg-neutral-800 dark:border-neutral-200 dark:bg-neutral-100 dark:hover:bg-neutral-200 md:w-auto"
              >
                <div className="rounded-full border border-neutral-800 bg-black p-3 transition-colors group-hover:border-white dark:border-neutral-300 dark:bg-white dark:group-hover:border-black">
                  <Mail className="h-5 w-5" />
                </div>
                <span className="min-w-0 flex-1 truncate text-left text-xl font-bold tracking-tight">{email}</span>
                {copied ? <Check className="h-5 w-5 shrink-0 text-green-500" /> : <Copy className="h-5 w-5 shrink-0 text-neutral-500 group-hover:text-white dark:group-hover:text-black" />}
              </button>
              <a
                href="tel:+237658714432"
                className="mt-4 flex items-center gap-4 rounded-xl border border-neutral-800 bg-neutral-900/50 px-6 py-4 transition-colors hover:border-neutral-700 hover:bg-neutral-800 dark:border-neutral-200 dark:bg-neutral-100 dark:hover:bg-neutral-200 md:w-max"
              >
                <div className="rounded-full border border-neutral-800 bg-black p-3 dark:border-neutral-300 dark:bg-white">
                  <Phone className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold tracking-tight">+237 6 58 71 44 32</span>
              </a>
            </div>

            <div>
              <p className="mb-4 text-lg font-bold uppercase tracking-wider text-neutral-500">Réseaux</p>
              <div className="flex gap-4">
                {([
                  { Icon: Linkedin, label: 'LinkedIn', href: linkedin },
                  { Icon: Instagram, label: 'Instagram', href: instagram },
                  { Icon: Github, label: 'GitHub', href: github },
                ] satisfies { Icon: LucideIcon; label: string; href?: string }[])
                  .filter(({ href }) => href)
                  .map(({ Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="flex h-14 w-14 items-center justify-center rounded-xl border border-neutral-800 bg-black text-white transition-colors duration-200 hover:bg-white hover:text-black dark:border-neutral-200 dark:bg-white dark:text-black dark:hover:bg-black dark:hover:text-white"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="rounded-3xl border border-neutral-800 bg-neutral-900/30 p-6 backdrop-blur-sm dark:border-neutral-200 dark:bg-neutral-100/60 md:p-8">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white text-black dark:bg-black dark:text-white">
                      <Mail className="h-10 w-10" />
                    </div>
                    <h3 className="mb-2 text-2xl font-bold">Message envoyé !</h3>
                    <p className="max-w-sm text-neutral-400 dark:text-neutral-500">Merci, je vous réponds sous 48 heures ouvrées.</p>
                    <button onClick={() => setStatus('idle')} className="mt-8 border-b border-current pb-1 text-xl font-bold">
                      Envoyer un autre message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onSubmit={submit} className="flex flex-col gap-6">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <label className="space-y-2">
                        <span className="text-lg font-bold uppercase text-neutral-500">Votre nom</span>
                        <input required name="name" autoComplete="name" placeholder="Jeanne Dupont" className={field} />
                      </label>
                      <label className="space-y-2">
                        <span className="text-lg font-bold uppercase text-neutral-500">Votre e-mail</span>
                        <input required name="senderEmail" type="email" autoComplete="email" placeholder="jeanne@exemple.fr" className={field} />
                      </label>
                    </div>
                    <label className="space-y-2">
                      <span className="text-lg font-bold uppercase text-neutral-500">Sujet</span>
                      <select name="subject" className={`${field} cursor-pointer appearance-none`}>
                        <option>Collaboration sur un projet</option>
                        <option>Offre d’emploi</option>
                        <option>Question générale</option>
                      </select>
                    </label>
                    <label className="space-y-2">
                      <span className="text-lg font-bold uppercase text-neutral-500">Message</span>
                      <textarea required name="message" rows={5} placeholder="Parlez-moi de votre projet…" className={`${field} resize-none`} />
                    </label>
                    {status === 'error' && (
                      <p role="alert" className="text-xl text-red-400">{sendError}</p>
                    )}
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-black transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-black dark:text-white dark:hover:bg-neutral-800"
                    >
                      {status === 'sending' ? 'ENVOI…' : 'ENVOYER'} <Send className="h-5 w-5" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <div className="flex w-full flex-col items-center justify-between gap-4 border-t border-neutral-900 pt-8 text-lg text-neutral-500 dark:border-neutral-200 md:flex-row">
          <p>
            © {new Date().getFullYear()} {name}. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <span>Basé à {location}</span>
            <span>Sur place ou à distance</span>
          </div>
        </div>
      </div>
    </section>
  )
}
