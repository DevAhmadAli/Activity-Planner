import { useState } from 'react'
import { Plus, Wifi, WifiOff, Check, Pencil, Trash2 } from 'lucide-react'
import { catById, powerStatusAt, toMinutes, nowMinutes, formatHHMM } from '../lib/model'
import TaskModal from './TaskModal'
import FocusTimer from './FocusTimer'

export default function TodayView({ tasks, setTasks, windows, powerEnabled, categories, tags, dateLabel }) {
  const [editing, setEditing] = useState(null)
  const [now] = useState(new Date())
  const nowMin = nowMinutes(now)

  const sorted = [...tasks].sort((a, b) => toMinutes(a.start) - toMinutes(b.start))
  const doneCount = tasks.filter(t => t.done).length
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0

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

  return (
    <div className="px-5 pb-28">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>{dateLabel}</p>
          <p className="text-sm font-medium mt-0.5">{doneCount}/{tasks.length} blocks done &middot; {pct}%</p>
        </div>
        <button
          onClick={() => setEditing('new')}
          className="flex items-center gap-1 rounded-full px-3 py-2 text-xs font-medium"
          style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}
        >
          <Plus size={14} /> Add block
        </button>
      </div>

      <FocusTimer />

      <div className="mt-5 space-y-2.5">
        {sorted.map(task => {
          const cat = catById(categories, task.cat)
          const startMin = toMinutes(task.start)
          const endMin = toMinutes(task.end === '24:00' ? '23:59' : task.end)
          const isActive = nowMin >= startMin && nowMin <= endMin
          const power = powerEnabled ? powerStatusAt(windows, startMin) : 'on'
          const mismatch = powerEnabled && task.needsInternet && power === 'off'

          return (
            <div
              key={task.id}
              className={`rounded-2xl p-3.5 border ${isActive ? 'active-glow' : ''}`}
              style={{
                background: 'var(--ink-surface)',
                borderColor: isActive ? cat.color : 'var(--ink-line)',
                '--glow-color': cat.color,
                opacity: task.done ? 0.55 : 1,
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <button
                    onClick={() => toggleDone(task.id)}
                    className="mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center border-2"
                    style={{ borderColor: cat.color, background: task.done ? cat.color : 'transparent' }}
                  >
                    {task.done && <Check size={12} color="#12151b" strokeWidth={3} />}
                  </button>
                  <div className="min-w-0">
                    <p className={`text-sm font-medium truncate ${task.done ? 'line-through' : ''}`}>{task.title}</p>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {formatHHMM(task.start)}&ndash;{formatHHMM(task.end)}
                      </span>
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded-md font-medium"
                        style={{ background: cat.dim, color: cat.color }}
                      >
                        {cat.label}{task.tag ? ` · ${task.tag}` : ''}
                      </span>
                      {powerEnabled && (task.needsInternet ? (
                        <Wifi size={12} color={mismatch ? 'var(--flag)' : 'var(--ink-muted)'} />
                      ) : (
                        <WifiOff size={12} color="var(--ink-muted)" />
                      ))}
                    </div>
                    {mismatch && (
                      <p className="text-[10px] mt-1" style={{ color: 'var(--flag)' }}>
                        ⚠ Needs internet, but power is off then — consider rescheduling
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => setEditing(task)} className="p-1.5 rounded-lg" style={{ background: 'var(--ink-surface-2)' }}>
                    <Pencil size={12} color="var(--ink-muted)" />
                  </button>
                  <button onClick={() => removeTask(task.id)} className="p-1.5 rounded-lg" style={{ background: 'var(--ink-surface-2)' }}>
                    <Trash2 size={12} color="var(--ink-muted)" />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
        {sorted.length === 0 && (
          <p className="text-center text-sm py-10" style={{ color: 'var(--ink-muted)' }}>
            No blocks yet — tap "Add block" to plan your day.
          </p>
        )}
      </div>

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
