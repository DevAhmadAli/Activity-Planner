import { useEffect, useState } from 'react'
import { powerStatusAt, nowMinutes } from '../lib/model'

export default function TopBar({ windows, powerEnabled }) {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(t)
  }, [])

  const status = powerEnabled ? powerStatusAt(windows, nowMinutes(now)) : 'on'
  const isOn = status === 'on'
  const timeStr = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  const hour = now.getHours()
  const greeting = hour < 11 ? 'Good morning' : hour < 16 ? 'Good afternoon' : hour < 20 ? 'Good evening' : 'Late night'

  return (
    <div className="flex items-center justify-between px-5 pt-6 pb-4">
      <div>
        <h1 className="font-display text-xl tracking-tight" style={{ color: 'var(--ink-text)' }}>
          {greeting}
        </h1>
        <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>{timeStr} &middot; StudyFlow</p>
      </div>
      {powerEnabled && (
        <div
          className="flex items-center gap-2 rounded-full px-3 py-1.5 border"
          style={{
            borderColor: isOn ? 'var(--grid)' : 'var(--lamp)',
            background: isOn ? 'var(--grid-dim)' : 'var(--lamp-dim)',
          }}
        >
          <span
            className="w-2 h-2 rounded-full pulse-dot"
            style={{ background: isOn ? 'var(--grid)' : 'var(--lamp)', color: isOn ? 'var(--grid)' : 'var(--lamp)' }}
          />
          <span className="text-xs font-medium" style={{ color: isOn ? 'var(--grid)' : 'var(--lamp)' }}>
            {isOn ? 'Grid on' : 'Lamp mode'}
          </span>
        </div>
      )}
    </div>
  )
}
