import { useState } from 'react'
import { Zap, ZapOff, Download, Upload, Bell, Plus, Trash2 } from 'lucide-react'
import { CATEGORY_COLORS } from '../lib/model'

export default function SettingsView({
  categories, setCategories,
  tags, setTags,
  powerEnabled, setPowerEnabled,
  windows, setWindows,
  anchorsEnabled, setAnchorsEnabled,
  anchors, setAnchors,
  onExport, onImport,
}) {
  const [newTag, setNewTag] = useState('')

  function updateCategory(id, field, val) {
    setCategories(categories.map(c => c.id === id ? { ...c, [field]: val } : c))
  }
  function addCategory() {
    const palette = CATEGORY_COLORS[categories.length % CATEGORY_COLORS.length]
    setCategories([...categories, { id: `c-${Date.now()}`, label: 'New category', ...palette }])
  }
  function removeCategory(id) {
    setCategories(categories.filter(c => c.id !== id))
  }

  function addTag() {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()])
      setNewTag('')
    }
  }
  function removeTag(t) {
    setTags(tags.filter(x => x !== t))
  }

  function updateWindow(i, field, val) {
    setWindows(windows.map((w, idx) => idx === i ? { ...w, [field]: val } : w))
  }
  function addWindow() {
    setWindows([...windows, { start: '09:00', end: '10:00', status: 'off' }])
  }
  function removeWindow(i) {
    setWindows(windows.filter((_, idx) => idx !== i))
  }

  function addAnchor() {
    setAnchors([...anchors, { id: `a-${Date.now()}`, name: '', time: '09:00' }])
  }
  function updateAnchor(id, field, val) {
    setAnchors(anchors.map(a => a.id === id ? { ...a, [field]: val } : a))
  }
  function removeAnchor(id) {
    setAnchors(anchors.filter(a => a.id !== id))
  }

  function requestNotifications() {
    if (typeof Notification !== 'undefined') Notification.requestPermission()
  }

  return (
    <div className="px-5 pb-28">
      <h2 className="font-display text-lg mb-4">Settings</h2>

      {/* Categories */}
      <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--ink-muted)' }}>Categories</p>
      <div className="space-y-2 mb-2">
        {categories.map(c => (
          <div key={c.id} className="flex items-center gap-2 rounded-xl p-2.5" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
            <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ background: c.color }} />
            <input value={c.label} onChange={e => updateCategory(c.id, 'label', e.target.value)}
              className="flex-1 text-sm bg-transparent outline-none" disabled={c.id === 'anchor'} />
            {c.id !== 'anchor' && <button onClick={() => removeCategory(c.id)}><Trash2 size={13} color="var(--ink-muted)" /></button>}
          </div>
        ))}
      </div>
      <button onClick={addCategory} className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full mb-6" style={{ background: 'var(--ink-surface-2)', color: 'var(--ink-muted)' }}>
        <Plus size={12} /> Add category
      </button>

      {/* Tags */}
      <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--ink-muted)' }}>Tags</p>
      <p className="text-xs mb-3" style={{ color: 'var(--ink-muted)' }}>Subjects, projects, or clients you want to track time against.</p>
      <div className="flex flex-wrap gap-2 mb-2">
        {tags.map(t => (
          <span key={t} className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-full" style={{ background: 'var(--ink-surface-2)', color: 'var(--ink-text)' }}>
            {t}
            <button onClick={() => removeTag(t)}><Trash2 size={11} color="var(--ink-muted)" /></button>
          </span>
        ))}
      </div>
      <div className="flex gap-2 mb-6">
        <input value={newTag} onChange={e => setNewTag(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTag()}
          placeholder="Add a tag" className="flex-1 text-sm rounded-xl px-3 py-2 outline-none"
          style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }} />
        <button onClick={addTag} className="px-3 rounded-xl text-sm" style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}>Add</button>
      </div>

      {/* Power cuts toggle */}
      <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--ink-muted)' }}>Power / internet cuts</p>
      <button
        onClick={() => setPowerEnabled(!powerEnabled)}
        className="w-full flex items-center justify-between rounded-xl p-3 mb-3"
        style={{ background: powerEnabled ? 'var(--lamp-dim)' : 'var(--ink-surface)', border: `1px solid ${powerEnabled ? 'var(--lamp)' : 'var(--ink-line)'}` }}
      >
        <span className="text-sm" style={{ color: powerEnabled ? 'var(--lamp)' : 'var(--ink-text)' }}>
          {powerEnabled ? 'Enabled — tracking scheduled outages' : 'Disabled — no outages tracked'}
        </span>
        {powerEnabled ? <Zap size={16} color="var(--lamp)" /> : <ZapOff size={16} color="var(--ink-muted)" />}
      </button>

      {powerEnabled && (
        <div className="space-y-2 mb-3">
          {windows.map((w, i) => (
            <div key={i} className="flex items-center gap-2 rounded-xl p-2.5" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
              {w.status === 'on' ? <Zap size={15} color="var(--grid)" /> : <ZapOff size={15} color="var(--lamp)" />}
              <input type="time" value={w.start} onChange={e => updateWindow(i, 'start', e.target.value)}
                className="text-xs rounded-lg px-2 py-1 outline-none" style={{ background: 'var(--ink-surface-2)' }} />
              <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>&ndash;</span>
              <input type="time" value={w.end === '24:00' ? '23:59' : w.end} onChange={e => updateWindow(i, 'end', e.target.value)}
                className="text-xs rounded-lg px-2 py-1 outline-none" style={{ background: 'var(--ink-surface-2)' }} />
              <select value={w.status} onChange={e => updateWindow(i, 'status', e.target.value)}
                className="ml-auto text-xs rounded-lg px-2 py-1"
                style={{ background: w.status === 'on' ? 'var(--grid-dim)' : 'var(--lamp-dim)', color: w.status === 'on' ? 'var(--grid)' : 'var(--lamp)' }}>
                <option value="on">On</option>
                <option value="off">Off</option>
              </select>
              <button onClick={() => removeWindow(i)}><Trash2 size={13} color="var(--ink-muted)" /></button>
            </div>
          ))}
          <button onClick={addWindow} className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full" style={{ background: 'var(--ink-surface-2)', color: 'var(--ink-muted)' }}>
            <Plus size={12} /> Add window
          </button>
        </div>
      )}

      {/* Anchors */}
      <p className="text-xs font-semibold uppercase tracking-wide mb-2 mt-6" style={{ color: 'var(--ink-muted)' }}>Daily recurring anchors</p>
      <button
        onClick={() => setAnchorsEnabled(!anchorsEnabled)}
        className="w-full flex items-center justify-between rounded-xl p-3 mb-3"
        style={{ background: anchorsEnabled ? 'var(--grid-dim)' : 'var(--ink-surface)', border: `1px solid ${anchorsEnabled ? 'var(--grid)' : 'var(--ink-line)'}` }}
      >
        <span className="text-sm" style={{ color: anchorsEnabled ? 'var(--grid)' : 'var(--ink-text)' }}>
          {anchorsEnabled ? 'Enabled' : 'Disabled'}
        </span>
      </button>
      {anchorsEnabled && (
        <div className="space-y-2 mb-3">
          {anchors.map(a => (
            <div key={a.id} className="flex items-center gap-2 rounded-xl p-2.5" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
              <input value={a.name} onChange={e => updateAnchor(a.id, 'name', e.target.value)} placeholder="Name"
                className="flex-1 text-sm bg-transparent outline-none" />
              <input type="time" value={a.time} onChange={e => updateAnchor(a.id, 'time', e.target.value)}
                className="text-xs rounded-lg px-2 py-1 outline-none" style={{ background: 'var(--ink-surface-2)' }} />
              <button onClick={() => removeAnchor(a.id)}><Trash2 size={13} color="var(--ink-muted)" /></button>
            </div>
          ))}
          <button onClick={addAnchor} className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full" style={{ background: 'var(--ink-surface-2)', color: 'var(--ink-muted)' }}>
            <Plus size={12} /> Add anchor
          </button>
        </div>
      )}

      <button
        onClick={requestNotifications}
        className="w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium mb-3 mt-4"
        style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}
      >
        <Bell size={15} /> Enable local reminders
      </button>

      <div className="flex gap-2">
        <button onClick={onExport} className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-medium" style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}>
          <Download size={14} /> Export data
        </button>
        <label className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-medium cursor-pointer" style={{ background: 'var(--ink-surface-2)', border: '1px solid var(--ink-line)' }}>
          <Upload size={14} /> Import data
          <input type="file" accept="application/json" className="hidden" onChange={onImport} />
        </label>
      </div>

      <p className="text-[11px] mt-6 text-center" style={{ color: 'var(--ink-muted)' }}>
        All data is stored on this device. Nothing is sent anywhere — StudyFlow works fully offline.
      </p>
    </div>
  )
}
