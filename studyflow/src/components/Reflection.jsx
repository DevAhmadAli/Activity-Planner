import { useState } from 'react'

const MOODS = [
  { v: 1, e: '😞' }, { v: 2, e: '😕' }, { v: 3, e: '😐' }, { v: 4, e: '🙂' }, { v: 5, e: '😄' },
]

export default function Reflection({ value, onChange }) {
  const [note, setNote] = useState(value?.note || '')

  function setMood(v) {
    onChange({ mood: v, note })
  }
  function saveNote() {
    onChange({ mood: value?.mood, note })
  }

  return (
    <div className="rounded-2xl px-4 py-3.5 mb-4" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
      <p className="text-[10px] uppercase tracking-wide mb-2.5" style={{ color: 'var(--ink-muted)' }}>How did today go?</p>
      <div className="flex items-center justify-between mb-2.5">
        {MOODS.map(m => (
          <button
            key={m.v}
            onClick={() => setMood(m.v)}
            className="text-xl w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: value?.mood === m.v ? 'var(--grid-dim)' : 'transparent', opacity: value?.mood === m.v ? 1 : 0.55 }}
          >
            {m.e}
          </button>
        ))}
      </div>
      <textarea
        value={note}
        onChange={e => setNote(e.target.value)}
        onBlur={saveNote}
        rows={2}
        placeholder="One line about today, if you feel like it (optional)"
        className="w-full text-sm bg-transparent outline-none resize-none"
        style={{ borderTop: '1px solid var(--ink-line)', paddingTop: '8px' }}
      />
    </div>
  )
}
