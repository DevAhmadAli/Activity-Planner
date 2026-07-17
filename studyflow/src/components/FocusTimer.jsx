import { useEffect, useRef, useState } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'

const PRESETS = [25, 45, 90]

export default function FocusTimer() {
  const [minutes, setMinutes] = useState(25)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft(s => {
          if (s <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            try { new Audio().play().catch(() => {}) } catch {}
            if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
              new Notification('Focus block done', { body: 'Time to check in on your task.' })
            }
            return 0
          }
          return s - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  function setPreset(m) {
    setMinutes(m)
    setSecondsLeft(m * 60)
    setRunning(false)
  }

  function reset() {
    setSecondsLeft(minutes * 60)
    setRunning(false)
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')

  return (
    <div className="rounded-2xl p-4 flex items-center justify-between" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
      <div>
        <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>Focus timer</p>
        <p className="font-display text-2xl tabular-nums mt-0.5">{mm}:{ss}</p>
        <div className="flex gap-1.5 mt-2">
          {PRESETS.map(p => (
            <button
              key={p}
              onClick={() => setPreset(p)}
              className="text-[10px] px-2 py-1 rounded-md"
              style={{
                background: minutes === p ? 'var(--grid-dim)' : 'var(--ink-surface-2)',
                color: minutes === p ? 'var(--grid)' : 'var(--ink-muted)',
              }}
            >
              {p}m
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={reset} className="p-2.5 rounded-full" style={{ background: 'var(--ink-surface-2)' }}>
          <RotateCcw size={15} color="var(--ink-muted)" />
        </button>
        <button
          onClick={() => setRunning(r => !r)}
          className="p-3 rounded-full"
          style={{ background: 'var(--grid)' }}
        >
          {running ? <Pause size={16} color="#0c1512" /> : <Play size={16} color="#0c1512" />}
        </button>
      </div>
    </div>
  )
}
