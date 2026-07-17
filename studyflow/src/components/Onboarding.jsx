import { useState } from 'react'
import { Check, Plus, Trash2, ArrowRight, ArrowLeft, Zap, Repeat } from 'lucide-react'
import { TEMPLATES, ANCHOR_PRESETS, CATEGORY_COLORS, DEFAULT_POWER_WINDOWS } from '../lib/model'

const STEPS = ['welcome', 'template', 'power', 'anchors', 'categories']

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0)
  const [templateKey, setTemplateKey] = useState('student')
  const [powerEnabled, setPowerEnabled] = useState(false)
  const [windows, setWindows] = useState(DEFAULT_POWER_WINDOWS)
  const [anchorsEnabled, setAnchorsEnabled] = useState(false)
  const [anchors, setAnchors] = useState([])
  const [categories, setCategories] = useState(TEMPLATES.student.categories)
  const [tags, setTags] = useState(TEMPLATES.student.tags)

  function pickTemplate(key) {
    setTemplateKey(key)
    setCategories(TEMPLATES[key].categories)
    setTags(TEMPLATES[key].tags)
  }

  function applyAnchorPreset(key) {
    setAnchors(ANCHOR_PRESETS[key].items.map((a, i) => ({ ...a, id: `a-${i}-${Date.now()}` })))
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

  function addCategory() {
    const palette = CATEGORY_COLORS[categories.length % CATEGORY_COLORS.length]
    setCategories([...categories, { id: `c-${Date.now()}`, label: 'New category', ...palette }])
  }
  function updateCategory(id, field, val) {
    setCategories(categories.map(c => c.id === id ? { ...c, [field]: val } : c))
  }
  function removeCategory(id) {
    setCategories(categories.filter(c => c.id !== id))
  }

  function finish() {
    const finalCategories = [...categories, { id: 'anchor', label: 'Anchor', color: '#c9a24b', dim: '#3a3320' }]
    onComplete({
      templateKey,
      categories: finalCategories,
      tags,
      powerEnabled,
      windows,
      anchorsEnabled,
      anchors: anchorsEnabled ? anchors.filter(a => a.name.trim()) : [],
    })
  }

  const stepName = STEPS[step]
  const canNext =
    stepName === 'welcome' ? true :
    stepName === 'template' ? true :
    stepName === 'power' ? true :
    stepName === 'anchors' ? true :
    categories.length > 0

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col px-6 py-8" style={{ background: 'var(--ink-bg)' }}>
      <div className="flex gap-1.5 mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="h-1 flex-1 rounded-full" style={{ background: i <= step ? 'var(--grid)' : 'var(--ink-line)' }} />
        ))}
      </div>

      <div className="flex-1">
        {stepName === 'welcome' && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--grid)' }}>Welcome</p>
            <h1 className="font-display text-3xl leading-tight mb-3">Set this up around your life, not ours.</h1>
            <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
              A few quick questions and StudyFlow will build a timeline, categories, and reminders that match how you actually work — whether that's exam prep, a job, a side project, or all three.
            </p>
          </div>
        )}

        {stepName === 'template' && (
          <div>
            <h2 className="font-display text-2xl mb-1">What are you organizing?</h2>
            <p className="text-sm mb-5" style={{ color: 'var(--ink-muted)' }}>This just picks a starting point — you can rename or change anything after.</p>
            <div className="space-y-2.5">
              {Object.entries(TEMPLATES).map(([key, t]) => (
                <button
                  key={key}
                  onClick={() => pickTemplate(key)}
                  className="w-full text-left rounded-2xl p-4 flex items-center justify-between"
                  style={{
                    background: templateKey === key ? 'var(--grid-dim)' : 'var(--ink-surface)',
                    border: `1px solid ${templateKey === key ? 'var(--grid)' : 'var(--ink-line)'}`,
                  }}
                >
                  <div>
                    <p className="text-sm font-semibold">{t.label}</p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>{t.blurb}</p>
                  </div>
                  {templateKey === key && <Check size={16} color="var(--grid)" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {stepName === 'power' && (
          <div>
            <h2 className="font-display text-2xl mb-1">Any scheduled power or internet cuts?</h2>
            <p className="text-sm mb-5" style={{ color: 'var(--ink-muted)' }}>
              If your area has predictable outages, we'll tag each block ON/OFF and warn you when an internet task lands in a blackout. If not, skip this — most people will.
            </p>
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setPowerEnabled(false)}
                className="flex-1 rounded-xl py-3 text-sm font-medium"
                style={{ background: !powerEnabled ? 'var(--grid-dim)' : 'var(--ink-surface)', border: `1px solid ${!powerEnabled ? 'var(--grid)' : 'var(--ink-line)'}`, color: !powerEnabled ? 'var(--grid)' : 'var(--ink-text)' }}
              >
                No, skip this
              </button>
              <button
                onClick={() => setPowerEnabled(true)}
                className="flex-1 rounded-xl py-3 text-sm font-medium flex items-center justify-center gap-1.5"
                style={{ background: powerEnabled ? 'var(--lamp-dim)' : 'var(--ink-surface)', border: `1px solid ${powerEnabled ? 'var(--lamp)' : 'var(--ink-line)'}`, color: powerEnabled ? 'var(--lamp)' : 'var(--ink-text)' }}
              >
                <Zap size={14} /> Yes, I have outages
              </button>
            </div>
            {powerEnabled && (
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                We've pre-filled a common pattern — edit the exact times any time later in Settings.
              </p>
            )}
          </div>
        )}

        {stepName === 'anchors' && (
          <div>
            <h2 className="font-display text-2xl mb-1">Daily recurring commitments?</h2>
            <p className="text-sm mb-5" style={{ color: 'var(--ink-muted)' }}>
              Things that happen at roughly the same time every day — prayers, workouts, standups, medication. These get their own protected slot on your timeline.
            </p>
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setAnchorsEnabled(false)}
                className="flex-1 rounded-xl py-3 text-sm font-medium"
                style={{ background: !anchorsEnabled ? 'var(--grid-dim)' : 'var(--ink-surface)', border: `1px solid ${!anchorsEnabled ? 'var(--grid)' : 'var(--ink-line)'}`, color: !anchorsEnabled ? 'var(--grid)' : 'var(--ink-text)' }}
              >
                No, skip this
              </button>
              <button
                onClick={() => setAnchorsEnabled(true)}
                className="flex-1 rounded-xl py-3 text-sm font-medium flex items-center justify-center gap-1.5"
                style={{ background: anchorsEnabled ? 'var(--grid-dim)' : 'var(--ink-surface)', border: `1px solid ${anchorsEnabled ? 'var(--grid)' : 'var(--ink-line)'}`, color: anchorsEnabled ? 'var(--grid)' : 'var(--ink-text)' }}
              >
                <Repeat size={14} /> Yes, add some
              </button>
            </div>

            {anchorsEnabled && (
              <>
                <div className="flex gap-2 mb-3 flex-wrap">
                  {Object.entries(ANCHOR_PRESETS).map(([key, p]) => (
                    <button key={key} onClick={() => applyAnchorPreset(key)}
                      className="text-[11px] px-2.5 py-1.5 rounded-full"
                      style={{ background: 'var(--ink-surface-2)', color: 'var(--ink-muted)', border: '1px solid var(--ink-line)' }}>
                      {p.label}
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  {anchors.map(a => (
                    <div key={a.id} className="flex items-center gap-2 rounded-xl p-2.5" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
                      <input
                        value={a.name}
                        onChange={e => updateAnchor(a.id, 'name', e.target.value)}
                        placeholder="Name"
                        className="flex-1 text-sm bg-transparent outline-none"
                      />
                      <input type="time" value={a.time} onChange={e => updateAnchor(a.id, 'time', e.target.value)}
                        className="text-xs rounded-lg px-2 py-1 outline-none" style={{ background: 'var(--ink-surface-2)' }} />
                      <button onClick={() => removeAnchor(a.id)}><Trash2 size={13} color="var(--ink-muted)" /></button>
                    </div>
                  ))}
                  <button onClick={addAnchor} className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full" style={{ background: 'var(--ink-surface-2)', color: 'var(--ink-muted)' }}>
                    <Plus size={12} /> Add one
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {stepName === 'categories' && (
          <div>
            <h2 className="font-display text-2xl mb-1">Your categories</h2>
            <p className="text-sm mb-5" style={{ color: 'var(--ink-muted)' }}>Rename, recolor, add, or remove — this is what you'll tag every block with.</p>
            <div className="space-y-2">
              {categories.map(c => (
                <div key={c.id} className="flex items-center gap-2 rounded-xl p-2.5" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
                  <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ background: c.color }} />
                  <input
                    value={c.label}
                    onChange={e => updateCategory(c.id, 'label', e.target.value)}
                    className="flex-1 text-sm bg-transparent outline-none"
                  />
                  <button onClick={() => removeCategory(c.id)}><Trash2 size={13} color="var(--ink-muted)" /></button>
                </div>
              ))}
              <button onClick={addCategory} className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full" style={{ background: 'var(--ink-surface-2)', color: 'var(--ink-muted)' }}>
                <Plus size={12} /> Add category
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 mt-8">
        {step > 0 && (
          <button onClick={() => setStep(step - 1)} className="p-3 rounded-xl" style={{ background: 'var(--ink-surface-2)' }}>
            <ArrowLeft size={16} color="var(--ink-muted)" />
          </button>
        )}
        <button
          onClick={() => step === STEPS.length - 1 ? finish() : setStep(step + 1)}
          disabled={!canNext}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-3 text-sm font-semibold"
          style={{ background: 'var(--grid)', color: '#0c1512', opacity: canNext ? 1 : 0.5 }}
        >
          {step === STEPS.length - 1 ? 'Start using StudyFlow' : 'Continue'}
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  )
}
