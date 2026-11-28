import React, { useEffect, useRef } from 'react'

export function CodeText({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const id = name.toUpperCase().replace(/\s+/g, '_')
    const source = `const INITIALIZE_SYSTEM = async () => { const Developer = { ID: "${id}", Origin: "Logpom_Douala_Cameroun", Role: "Full_Stack_Developer", Since: 2024, Mindset: "Comprendre_Le_Besoin_Avant_Tout" }; await System.load("React", "React_Native", "Vue_3", "TypeScript", "Node.js", "MySQL"); if (Project.isComplex) return Developer.solveWith(Logic + Physics + Experience); const Mission = "Livrer des applications web et mobiles qui tiennent dans le temps."; const magic = Developer.create({ clarity: true, aesthetics: "Bold_but_Purposeful", interaction: "Smooth", motion: "Physics_Inspired" }); return magic.deploy(); }; // Status: ONLINE | Mode: OPEN_TO_WORK <END_OF_SCRIPT>`

    const frag = document.createDocumentFragment()
    const chars: HTMLSpanElement[] = []
    source.split(/(\s+|[{}();,."=])/g).forEach((tok) => {
      if (!tok) return
      let cls = 'text-neutral-400 dark:text-neutral-500'
      if (/^(const|async|await|return|if|function|true|false)$/.test(tok)) cls = 'text-neutral-700 dark:text-neutral-200 font-bold'
      else if (tok.startsWith('"')) cls = 'text-black dark:text-white'
      else if (/^[A-Z][a-zA-Z0-9_]*$/.test(tok) && tok.length > 1) cls = 'text-neutral-600 dark:text-neutral-300'
      else if (tok.startsWith('//') || tok.startsWith('<')) cls = 'text-neutral-300 dark:text-neutral-600 italic'
      const word = document.createElement('span')
      word.className = cls
      for (const c of tok) {
        const s = document.createElement('span')
        s.textContent = c
        s.style.opacity = '0'
        word.appendChild(s)
        chars.push(s)
      }
      frag.appendChild(word)
    })
    el.replaceChildren(frag)

    let visible = true
    let start: number | null = null
    let raf = 0
    const total = chars.length
    const tick = (now: number) => {
      if (visible) {
        if (start === null) start = now
        const shown = Math.round(Math.min(((now - start) % 32000) / 30000, 1) * total)
        for (let i = 0; i < total; i++) {
          const want = i < shown ? '1' : '0'
          if (chars[i].style.opacity !== want) chars[i].style.opacity = want
        }
      }
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [name])

  return <div ref={ref} aria-hidden className="w-full select-none break-words text-justify leading-relaxed" />
}
