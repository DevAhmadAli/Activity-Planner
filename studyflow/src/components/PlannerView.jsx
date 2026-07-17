import { Plus, Trash2, Moon } from 'lucide-react'

export default function PlannerView({ plan, setPlan }) {
  function updateDay(idx, field, val) {
    setPlan(plan.map((d, i) => i === idx ? { ...d, [field]: val } : d))
  }
  function addDay() {
    const n = plan.length + 1
    setPlan([...plan, { day: n, phase: plan.at(-1)?.phase || 'Review', focus: '', lighter: false }])
  }
  function removeDay(idx) {
    setPlan(plan.filter((_, i) => i !== idx).map((d, i) => ({ ...d, day: i + 1 })))
  }

  const grouped = plan.reduce((acc, d) => {
    acc[d.phase] = acc[d.phase] || []
    acc[d.phase].push(d)
    return acc
  }, {})

  return (
    <div className="px-5 pb-28">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-lg">Sprint planner</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>{plan.length} days planned</p>
        </div>
        <button
          onClick={addDay}
          className="flex items-center gap-1 rounded-full px-3 py-2 text-xs font-medium"
          style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}
        >
          <Plus size={14} /> Add day
        </button>
      </div>

      {Object.entries(grouped).map(([phase, days]) => (
        <div key={phase} className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--grid)' }}>{phase}</p>
          <div className="space-y-2">
            {days.map((d) => {
              const idx = plan.findIndex(p => p.day === d.day)
              return (
                <div key={d.day} className="rounded-2xl p-3.5" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
                  <div className="flex items-start gap-3">
                    <div
                      className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-display text-sm"
                      style={{ background: 'var(--ink-surface-2)', color: 'var(--ink-text)' }}
                    >
                      {d.day}
                    </div>
                    <div className="flex-1 min-w-0 space-y-2">
                      <input
                        value={d.focus}
                        onChange={e => updateDay(idx, 'focus', e.target.value)}
                        placeholder="Today's focus (e.g. a topic, milestone, or goal)"
                        className="w-full text-sm bg-transparent outline-none border-b pb-1"
                        style={{ borderColor: 'var(--ink-line)' }}
                      />
                      <div className="flex items-center gap-2 flex-wrap">
                        <select
                          value={d.phase}
                          onChange={e => updateDay(idx, 'phase', e.target.value)}
                          className="text-[11px] rounded-md px-2 py-1"
                          style={{ background: 'var(--ink-surface-2)', color: 'var(--ink-muted)' }}
                        >
                          <option>Review</option>
                          <option>Depth & Application</option>
                          <option>Exam Drilling</option>
                        </select>
                        <button
                          onClick={() => updateDay(idx, 'lighter', !d.lighter)}
                          className="flex items-center gap-1 text-[11px] rounded-md px-2 py-1"
                          style={{
                            background: d.lighter ? 'var(--lamp-dim)' : 'var(--ink-surface-2)',
                            color: d.lighter ? 'var(--lamp)' : 'var(--ink-muted)',
                          }}
                        >
                          <Moon size={11} /> Lighter day
                        </button>
                        <button onClick={() => removeDay(idx)} className="ml-auto p-1">
                          <Trash2 size={13} color="var(--ink-muted)" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
