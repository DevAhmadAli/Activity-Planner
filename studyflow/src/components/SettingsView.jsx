import { useState } from 'react'
import { Zap, ZapOff, Download, Upload, Bell, Plus, Trash2 } from 'lucide-react'
import { CATEGORY_COLORS } from '../lib/model'
import Accordion from './Accordion'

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
    <div className="px-5 md:px-0 pb-28 md:pb-12 md:max-w-lg">
      <h2 className="font-display text-lg mb-4">Settings</h2>

      <Accordion title="Categories" subtitle={`${categories.length} configured`}>
        <div className="space-y-2 mb-2">
          {categories.map(c => (
            <div key={c.id} className="flex items-center gap-2 rounded-xl p-2.5" style={{ background: 'var(--ink-surface-2)' }}>
              <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ background: c.color }} />
              <input value={c.label} onChange={e => updateCategory(c.id, 'label', e.target.value)}
                className="flex-1 text-sm bg-transparent outline-none" disabled={c.id === 'anchor'} />
              {c.id !== 'anchor' && <button onClick={() => removeCategory(c.id)}><Trash2 size={13} color="var(--ink-muted)" /></button>}
            </div>
          ))}
        </div>
        <button onClick={addCategory} className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full" style={{ background: 'var(--ink-surface-2)', color: 'var(--ink-muted)' }}>
          <Plus size={12} /> Add category
        </button>
      </Accordion>

      <Accordion title="Tags" subtitle={tags.length ? tags.join(', ') : 'None yet'}>
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map(t => (
            <span key={t} className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-full" style={{ background: 'var(--ink-surface-2)' }}>
              {t}
              <button onClick={() => removeTag(t)}><Trash2 size={11} color="var(--ink-muted)" /></button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input value={newTag} onChange={e => setNewTag(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTag()}
            placeholder="Add a tag" className="flex-1 text-sm rounded-xl px-3 py-2 outline-none"
            style={{ background: 'var(--ink-surface-2)' }} />
          <button onClick={addTag} className="px-3 rounded-xl text-sm" style={{ background: 'var(--ink-surface-2)' }}>Add</button>
        </div>
      </Accordion>

      <Accordion
        title="Power / internet cuts"
        subtitle={powerEnabled ? `Tracking ${windows.length} windows` : 'Disabled'}
        right={
          <span onClick={e => { e.stopPropagation(); setPowerEnabled(!powerEnabled) }} className="cursor-pointer">
            {powerEnabled ? <Zap size={15} color="var(--lamp)" /> : <ZapOff size={15} color="var(--ink-muted)" />}
          </span>
        }
      >
        <button
          onClick={() => setPowerEnabled(!powerEnabled)}
          className="w-full text-left text-xs mb-3"
          style={{ color: powerEnabled ? 'var(--lamp)' : 'var(--ink-muted)' }}
        >
          {powerEnabled ? 'Enabled — tap to disable' : 'Tap to enable outage tracking'}
        </button>
        {powerEnabled && (
          <div className="space-y-2">
            {windows.map((w, i) => (
              <div key={i} className="flex items-center gap-2 rounded-xl p-2.5" style={{ background: 'var(--ink-surface-2)' }}>
                {w.status === 'on' ? <Zap size={14} color="var(--grid)" /> : <ZapOff size={14} color="var(--lamp)" />}
                <input type="time" value={w.start} onChange={e => updateWindow(i, 'start', e.target.value)}
                  className="text-xs rounded-lg px-2 py-1 outline-none" style={{ background: 'var(--ink-bg)' }} />
                <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>&ndash;</span>
                <input type="time" value={w.end === '24:00' ? '23:59' : w.end} onChange={e => updateWindow(i, 'end', e.target.value)}
                  className="text-xs rounded-lg px-2 py-1 outline-none" style={{ background: 'var(--ink-bg)' }} />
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
      </Accordion>

      <Accordion title="Daily recurring anchors" subtitle={anchorsEnabled ? `${anchors.length} set` : 'Disabled'}>
        <button
          onClick={() => setAnchorsEnabled(!anchorsEnabled)}
          className="w-full text-left text-xs mb-3"
          style={{ color: anchorsEnabled ? 'var(--grid)' : 'var(--ink-muted)' }}
        >
          {anchorsEnabled ? 'Enabled — tap to disable' : 'Tap to enable'}
        </button>
        {anchorsEnabled && (
          <div className="space-y-2">
            {anchors.map(a => (
              <div key={a.id} className="flex items-center gap-2 rounded-xl p-2.5" style={{ background: 'var(--ink-surface-2)' }}>
                <input value={a.name} onChange={e => updateAnchor(a.id, 'name', e.target.value)} placeholder="Name"
                  className="flex-1 text-sm bg-transparent outline-none" />
                <input type="time" value={a.time} onChange={e => updateAnchor(a.id, 'time', e.target.value)}
                  className="text-xs rounded-lg px-2 py-1 outline-none" style={{ background: 'var(--ink-bg)' }} />
                <button onClick={() => removeAnchor(a.id)}><Trash2 size={13} color="var(--ink-muted)" /></button>
              </div>
            ))}
            <button onClick={addAnchor} className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full" style={{ background: 'var(--ink-surface-2)', color: 'var(--ink-muted)' }}>
              <Plus size={12} /> Add anchor
            </button>
          </div>
        )}
      </Accordion>

      <Accordion title="Notifications & data" subtitle="Local reminders, backup, export">
        <button
          onClick={requestNotifications}
          className="w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium mb-3"
          style={{ background: 'var(--ink-surface-2)' }}
        >
          <Bell size={15} /> Enable local reminders
        </button>
        <div className="flex gap-2">
          <button onClick={onExport} className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-medium" style={{ background: 'var(--ink-surface-2)' }}>
            <Download size={14} /> Export
          </button>
          <label className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-medium cursor-pointer" style={{ background: 'var(--ink-surface-2)' }}>
            <Upload size={14} /> Import
            <input type="file" accept="application/json" className="hidden" onChange={onImport} />
          </label>
        </div>
      </Accordion>

      <p className="text-[11px] mt-4 text-center" style={{ color: 'var(--ink-muted)' }}>
        All data is stored on this device. Nothing is sent anywhere.
      </p>
    </div>
  )
}
