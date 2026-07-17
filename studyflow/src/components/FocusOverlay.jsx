import { useEffect, useRef, useState } from 'react'
import { Pause, Play, X } from 'lucide-react'

export default function FocusOverlay({ minutes, taskTitle, onClose, onFinish }) {
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60)
  const [running, setRunning] = useState(true)
  const total = minutes * 60
  const intervalRef = useRef(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft(s => {
          if (s <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            onFinish?.()
            return 0
          }
          return s - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')
  const progress = 1 - secondsLeft / total
  const r = 120
  const circumference = 2 * Math.PI * r

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center" style={{ background: 'var(--ink-bg)' }}>
      <button onClick={onClose} className="absolute top-6 right-6 p-2 rounded-full" style={{ background: 'var(--ink-surface)' }}>
        <X size={18} color="var(--ink-muted)" />
      </button>

      {taskTitle && (
        <p className="text-sm mb-8 px-8 text-center" style={{ color: 'var(--ink-muted)' }}>{taskTitle}</p>
      )}

      <svg width={280} height={280} viewBox="0 0 280 280" className="mb-8">
        <circle cx={140} cy={140} r={r} fill="none" stroke="var(--ink-surface-2)" strokeWidth={6} />
        <circle
          cx={140} cy={140} r={r} fill="none" stroke="var(--grid)" strokeWidth={6} strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
          transform="rotate(-90 140 140)"
          style={{ transition: 'stroke-dashoffset 1s linear' }}
        />
        <text x="140" y="150" textAnchor="middle" fontSize="44" fontFamily="Fraunces, serif" fill="var(--ink-text)">
          {mm}:{ss}
        </text>
      </svg>

      <button
        onClick={() => setRunning(r => !r)}
        className="p-5 rounded-full"
        style={{ background: 'var(--grid)' }}
      >
        {running ? <Pause size={22} color="#0c1512" /> : <Play size={22} color="#0c1512" />}
      </button>

      <p className="text-xs mt-8" style={{ color: 'var(--ink-muted)' }}>Breathe. One thing at a time.</p>
    </div>
  )
}
