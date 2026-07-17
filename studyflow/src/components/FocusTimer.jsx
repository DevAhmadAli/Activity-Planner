import { useState } from 'react'
import { Play } from 'lucide-react'
import FocusOverlay from './FocusOverlay'

const PRESETS = [25, 45, 90]

export default function FocusTimer({ onSessionComplete }) {
  const [minutes, setMinutes] = useState(25)
  const [active, setActive] = useState(false)

  return (
    <>
      <div className="flex items-center gap-2 mb-4">
        {PRESETS.map(p => (
          <button
            key={p}
            onClick={() => setMinutes(p)}
            className="text-xs px-3 py-1.5 rounded-full"
            style={{
              background: minutes === p ? 'var(--grid-dim)' : 'var(--ink-surface)',
              color: minutes === p ? 'var(--grid)' : 'var(--ink-muted)',
              border: `1px solid ${minutes === p ? 'var(--grid)' : 'var(--ink-line)'}`,
            }}
          >
            {p}m
          </button>
        ))}
        <button
          onClick={() => setActive(true)}
          className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full ml-auto"
          style={{ background: 'var(--grid)', color: '#0c1512' }}
        >
          <Play size={12} /> Focus
        </button>
      </div>

      {active && (
        <FocusOverlay
          minutes={minutes}
          onClose={() => setActive(false)}
          onFinish={() => { onSessionComplete?.(minutes); }}
        />
      )}
    </>
  )
}
