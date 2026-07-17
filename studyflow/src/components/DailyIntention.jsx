import { useState } from 'react'
import { Sparkle, Check } from 'lucide-react'

export default function DailyIntention({ value, onChange }) {
  const [editing, setEditing] = useState(!value)
  const [draft, setDraft] = useState(value || '')

  function save() {
    onChange(draft.trim())
    setEditing(false)
  }

  if (!editing && value) {
    return (
      <button
        onClick={() => { setDraft(value); setEditing(true) }}
        className="w-full text-left rounded-2xl px-4 py-3 mb-4 flex items-start gap-2.5"
        style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}
      >
        <Sparkle size={15} color="var(--grid)" className="mt-0.5 shrink-0" />
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-wide mb-0.5" style={{ color: 'var(--ink-muted)' }}>Today's intention</p>
          <p className="text-sm truncate">{value}</p>
        </div>
      </button>
    )
  }

  return (
    <div className="rounded-2xl px-4 py-3 mb-4" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
      <p className="text-[10px] uppercase tracking-wide mb-1.5 flex items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
        <Sparkle size={12} color="var(--grid)" /> What matters most today?
      </p>
      <div className="flex items-center gap-2">
        <input
          autoFocus
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && save()}
          placeholder="One thing you want to get right today"
          className="flex-1 text-sm bg-transparent outline-none"
        />
        <button onClick={save} className="p-1.5 rounded-lg shrink-0" style={{ background: 'var(--grid-dim)' }}>
          <Check size={13} color="var(--grid)" />
        </button>
      </div>
    </div>
  )
}
