import { useState } from 'react'
import { Plus, X, RefreshCw, Trash2 } from 'lucide-react'

export default function LogView({ entries, setEntries, tags }) {
  const [adding, setAdding] = useState(false)
  const [filter, setFilter] = useState('All')
  const [form, setForm] = useState({ subject: '', question: '', note: '', reviewAgain: true })

  function add() {
    if (!form.question.trim()) return
    setEntries([{ ...form, id: `e-${Date.now()}` }, ...entries])
    setForm({ subject: tags[0] || '', question: '', note: '', reviewAgain: true })
    setAdding(false)
  }
  function toggleReview(id) {
    setEntries(entries.map(e => e.id === id ? { ...e, reviewAgain: !e.reviewAgain } : e))
  }
  function remove(id) {
    setEntries(entries.filter(e => e.id !== id))
  }

  const subjectsUsed = ['All', ...new Set(entries.map(e => e.subject))]
  const visible = filter === 'All' ? entries : entries.filter(e => e.subject === filter)

  return (
    <div className="px-5 pb-28">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-lg">Error log</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>{entries.filter(e => e.reviewAgain).length} flagged for review</p>
        </div>
        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-1 rounded-full px-3 py-2 text-xs font-medium"
          style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}
        >
          <Plus size={14} /> Add mistake
        </button>
      </div>

      <div className="flex gap-2 mb-4 overflow-x-auto">
        {subjectsUsed.map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className="shrink-0 text-[11px] px-2.5 py-1.5 rounded-full"
            style={{
              background: filter === s ? 'var(--grid-dim)' : 'var(--ink-surface-2)',
              color: filter === s ? 'var(--grid)' : 'var(--ink-muted)',
              border: `1px solid ${filter === s ? 'var(--grid)' : 'var(--ink-line)'}`,
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        {visible.map(e => (
          <div key={e.id} className="rounded-2xl p-3.5" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="text-[10px] px-1.5 py-0.5 rounded-md font-medium" style={{ background: 'var(--ink-surface-2)', color: 'var(--ink-muted)' }}>
                  {e.subject}
                </span>
                <p className="text-sm mt-1.5">{e.question}</p>
                {e.note && <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>{e.note}</p>}
              </div>
              <button onClick={() => remove(e.id)} className="shrink-0 p-1"><Trash2 size={13} color="var(--ink-muted)" /></button>
            </div>
            <button
              onClick={() => toggleReview(e.id)}
              className="flex items-center gap-1.5 mt-2.5 text-[11px] px-2 py-1 rounded-md"
              style={{
                background: e.reviewAgain ? 'var(--lamp-dim)' : 'var(--ink-surface-2)',
                color: e.reviewAgain ? 'var(--lamp)' : 'var(--ink-muted)',
              }}
            >
              <RefreshCw size={11} /> {e.reviewAgain ? 'Flagged for review' : 'Mastered'}
            </button>
          </div>
        ))}
        {visible.length === 0 && (
          <p className="text-center text-sm py-10" style={{ color: 'var(--ink-muted)' }}>
            No entries yet. Log every mistake here as you mark past papers — this becomes your final-days revision list.
          </p>
        )}
      </div>

      {adding && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" style={{ background: 'rgba(0,0,0,0.55)' }} onClick={() => setAdding(false)}>
          <div className="w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl p-5 pb-8" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }} onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg">Log a mistake</h2>
              <button onClick={() => setAdding(false)}><X size={18} color="var(--ink-muted)" /></button>
            </div>
            <div className="space-y-3">
              {tags.length > 0 ? (
                <select
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  className="w-full rounded-xl px-3 py-2 text-sm outline-none"
                  style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}
                >
                  <option value="">No tag</option>
                  {tags.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              ) : (
                <input
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  placeholder="Tag (e.g. subject, project name)"
                  className="w-full rounded-xl px-3 py-2 text-sm outline-none"
                  style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}
                />
              )}
              <textarea
                value={form.question}
                onChange={e => setForm(f => ({ ...f, question: e.target.value }))}
                placeholder="The question or concept you got wrong"
                rows={2}
                className="w-full rounded-xl px-3 py-2 text-sm outline-none resize-none"
                style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}
              />
              <textarea
                value={form.note}
                onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                placeholder="Why you got it wrong / the correct answer"
                rows={2}
                className="w-full rounded-xl px-3 py-2 text-sm outline-none resize-none"
                style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}
              />
            </div>
            <button onClick={add} className="w-full mt-5 rounded-xl py-2.5 text-sm font-semibold" style={{ background: 'var(--grid)', color: '#0c1512' }}>
              Save entry
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
