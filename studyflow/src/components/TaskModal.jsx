import { useState } from 'react'
import { X } from 'lucide-react'

export default function TaskModal({ task, categories, tags, powerEnabled, onSave, onClose }) {
  const [form, setForm] = useState(task || {
    title: '', cat: categories[0]?.id || 'life', tag: '', start: '09:00', end: '10:00', needsInternet: false, done: false,
  })

  function update(field, val) { setForm(f => ({ ...f, [field]: val })) }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" style={{ background: 'rgba(0,0,0,0.55)' }} onClick={onClose}>
      <div
        className="w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl p-5 pb-8 max-h-[88vh] overflow-y-auto"
        style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg">{task ? 'Edit block' : 'New block'}</h2>
          <button onClick={onClose}><X size={18} color="var(--ink-muted)" /></button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs" style={{ color: 'var(--ink-muted)' }}>Title</label>
            <input
              value={form.title}
              onChange={e => update('title', e.target.value)}
              className="w-full mt-1 rounded-xl px-3 py-2 text-sm outline-none"
              style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}
              placeholder="What are you doing in this block?"
            />
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs" style={{ color: 'var(--ink-muted)' }}>Start</label>
              <input type="time" value={form.start} onChange={e => update('start', e.target.value)}
                className="w-full mt-1 rounded-xl px-3 py-2 text-sm outline-none"
                style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }} />
            </div>
            <div className="flex-1">
              <label className="text-xs" style={{ color: 'var(--ink-muted)' }}>End</label>
              <input type="time" value={form.end} onChange={e => update('end', e.target.value)}
                className="w-full mt-1 rounded-xl px-3 py-2 text-sm outline-none"
                style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }} />
            </div>
          </div>

          <div>
            <label className="text-xs" style={{ color: 'var(--ink-muted)' }}>Category</label>
            <div className="flex gap-2 mt-1 flex-wrap">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => update('cat', c.id)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium"
                  style={{
                    background: form.cat === c.id ? c.dim : 'var(--ink-surface-2)',
                    color: form.cat === c.id ? c.color : 'var(--ink-muted)',
                    border: `1px solid ${form.cat === c.id ? c.color : 'var(--ink-line)'}`,
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {tags.length > 0 && (
            <div>
              <label className="text-xs" style={{ color: 'var(--ink-muted)' }}>Tag (optional)</label>
              <select
                value={form.tag}
                onChange={e => update('tag', e.target.value)}
                className="w-full mt-1 rounded-xl px-3 py-2 text-sm outline-none"
                style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}
              >
                <option value="">None</option>
                {tags.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          )}

          {powerEnabled && (
            <label className="flex items-center gap-2 text-sm mt-1">
              <input type="checkbox" checked={form.needsInternet} onChange={e => update('needsInternet', e.target.checked)} />
              Needs internet
            </label>
          )}
        </div>

        <button
          onClick={() => form.title.trim() && onSave(form)}
          className="w-full mt-5 rounded-xl py-2.5 text-sm font-semibold"
          style={{ background: 'var(--grid)', color: '#0c1512' }}
        >
          Save block
        </button>
      </div>
    </div>
  )
}
