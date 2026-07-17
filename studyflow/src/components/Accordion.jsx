import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Accordion({ title, subtitle, defaultOpen = false, right, children }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="rounded-2xl overflow-hidden mb-3" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3.5 text-left"
      >
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">{title}</p>
          {subtitle && <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--ink-muted)' }}>{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-3">
          {right}
          <ChevronDown size={16} color="var(--ink-muted)" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' }} />
        </div>
      </button>
      {open && (
        <div className="px-4 pb-4 pt-1" style={{ borderTop: '1px solid var(--ink-line)' }}>
          {children}
        </div>
      )}
    </div>
  )
}
