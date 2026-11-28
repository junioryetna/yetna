import React, { useEffect, useState } from 'react'

type Props = { color: string; items: React.ReactNode[]; forceClose?: boolean }

export function Folder({ color, items, forceClose = false }: Props) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (forceClose) setOpen(false)
  }, [forceClose])

  const isOpen = open && !forceClose
  const style = {
    '--folder-color': color,
    '--folder-back-color': darken(color),
  } as React.CSSProperties

  return (
    <div className="folder-container scale-90 transition-transform duration-300 ease-out hover:scale-95">
      <div
        role="button"
        tabIndex={0}
        aria-label={isOpen ? 'Fermer le dossier' : 'Ouvrir le dossier'}
        className={`folder ${isOpen ? 'open' : ''}`}
        style={style}
        onClick={() => !forceClose && setOpen(!isOpen)}
        onKeyDown={(e) => e.key === 'Enter' && !forceClose && setOpen(!isOpen)}
      >
        <div className="folder__back">
          {items.slice(0, 3).map((item, i) => (
            <div key={i} className="paper">
              {item}
            </div>
          ))}
          <div className="folder__front" />
          <div className="folder__front right" />
        </div>
      </div>
    </div>
  )
}

function darken(hex: string) {
  let h = hex.replace('#', '')
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  const n = parseInt(h, 16)
  const ch = (v: number) => Math.max(0, Math.min(255, Math.floor(v * 0.85)))
  const r = ch((n >> 16) & 255)
  const g = ch((n >> 8) & 255)
  const b = ch(n & 255)
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
}
