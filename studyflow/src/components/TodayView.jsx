import { useState, useMemo } from 'react'
import { Plus, Check, Pencil, Trash2, AlertCircle } from 'lucide-react'
import { catById, powerStatusAt, toMinutes, nowMinutes, formatHHMM } from '../lib/model'
import TaskModal from './TaskModal'
import FocusTimer from './FocusTimer'
import DailyIntention from './DailyIntention'
import Reflection from './Reflection'

const PERIODS = [
  { key: 'morning', label: 'Morning', from: 0, to: 12 * 60 },
  { key: 'afternoon', label: 'Afternoon', from: 12 * 60, to: 17 * 60 },
  { key: 'evening', label: 'Evening', from: 17 * 60, to: 21 * 60 },
  { key: 'night', label: 'Night', from: 21 * 60, to: 24 * 60 + 1 },
]

export default function TodayView({
  tasks, setTasks, windows, powerEnabled, categories, tags, dateLabel,
  intention, onIntentionChange, reflection, onReflectionChange,
}) {
  const [editing, setEditing] = useState(null)
  const [now] = useState(new Date())
  const nowMin = nowMinutes(now)

  const sorted = [...tasks].sort((a, b) => toMinutes(a.start) - toMinutes(b.start))
  const doneCount = tasks.filter(t => t.done).length
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0

  const grouped = useMemo(() => {
    return PERIODS.map(p => ({
      ...p,
      items: sorted.filter(t => {
        const m = toMinutes(t.start)
        return m >= p.from && m < p.to
      }),
    })).filter(p => p.items.length > 0)
  }, [sorted])

  function toggleDone(id) {
    setTasks(sorted.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }
  function removeTask(id) {
    setTasks(tasks.filter(t => t.id !== id))
  }
  function saveTask(task) {
    if (task.id) {
      setTasks(tasks.map(t => t.id === task.id ? task : t))
    } else {
      setTasks([...tasks, { ...task, id: `t-${Date.now()}` }])
    }
    setEditing(null)
  }

  const isEvening = nowMin >= 18 * 60

  return (
    <div className="px-5 md:px-0 pb-28 md:pb-12">
      <div className="flex items-center justify-between mb-1">
        <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>{dateLabel}</p>
        <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>{doneCount}/{tasks.length} &middot; {pct}%</p>
      </div>
      <div className="h-1 rounded-full mb-5" style={{ background: 'var(--ink-surface-2)' }}>
        <div className="h-1 rounded-full transition-all" style={{ width: `${pct}%`, background: 'var(--grid)' }} />
      </div>

      <DailyIntention value={intention} onChange={onIntentionChange} />

      <div className="flex items-center justify-between mb-1">
        <p className="text-[10px] uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>Focus session</p>
      </div>
      <FocusTimer />

      {grouped.map(period => {
        const doneInPeriod = period.items.filter(t => t.done).length
        return (
          <div key={period.key} className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] uppercase tracking-wide font-semibold" style={{ color: 'var(--ink-muted)' }}>{period.label}</p>
              <p className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>{doneInPeriod}/{period.items.length}</p>
            </div>
            <div className="space-y-1.5">
              {period.items.map(task => {
                const cat = catById(categories, task.cat)
                const startMin = toMinutes(task.start)
                const endMin = toMinutes(task.end === '24:00' ? '23:59' : task.end)
                const isActive = nowMin >= startMin && nowMin <= endMin
                const power = powerEnabled ? powerStatusAt(windows, startMin) : 'on'
                const mismatch = powerEnabled && task.needsInternet && power === 'off'

                return (
                  <div
                    key={task.id}
                    className="group flex items-start gap-3 rounded-xl py-2.5 pl-3 pr-2"
                    style={{
                      borderLeft: `3px solid ${cat.color}`,
                      background: isActive ? 'var(--ink-surface)' : 'transparent',
                      opacity: task.done ? 0.5 : 1,
                    }}
                  >
                    <button
                      onClick={() => toggleDone(task.id)}
                      className="mt-0.5 shrink-0 w-4.5 h-4.5 rounded-full flex items-center justify-center border-2"
                      style={{ borderColor: cat.color, background: task.done ? cat.color : 'transparent', width: 18, height: 18 }}
                    >
                      {task.done && <Check size={11} color="#12151b" strokeWidth={3} />}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[11px] tabular-nums shrink-0" style={{ color: 'var(--ink-muted)' }}>
                          {formatHHMM(task.start)}
                        </span>
                        <p className={`text-sm truncate ${task.done ? 'line-through' : ''}`}>{task.title}</p>
                      </div>
                      <p className="text-[11px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                        {cat.label}{task.tag ? ` · ${task.tag}` : ''}
                      </p>
                      {mismatch && (
                        <p className="flex items-center gap-1 text-[10px] mt-1" style={{ color: 'var(--flag)' }}>
                          <AlertCircle size={10} /> Needs internet during a power-off window
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0 opacity-40 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setEditing(task)} className="p-1"><Pencil size={12} color="var(--ink-muted)" /></button>
                      <button onClick={() => removeTask(task.id)} className="p-1"><Trash2 size={12} color="var(--ink-muted)" /></button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}

      <button
        onClick={() => setEditing('new')}
        className="w-full flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-medium mb-6"
        style={{ background: 'var(--ink-surface)', border: '1px dashed var(--ink-line)', color: 'var(--ink-muted)' }}
      >
        <Plus size={14} /> Add block
      </button>

      {isEvening && (
        <Reflection value={reflection} onChange={onReflectionChange} />
      )}

      {sorted.length === 0 && (
        <p className="text-center text-sm py-10" style={{ color: 'var(--ink-muted)' }}>
          No blocks yet — tap "Add block" to plan your day.
        </p>
      )}

      {editing && (
        <TaskModal
          task={editing === 'new' ? null : editing}
          categories={categories}
          tags={tags}
          powerEnabled={powerEnabled}
          onSave={saveTask}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  )
}
