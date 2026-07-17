import { Flame } from 'lucide-react'

const MOOD_EMOJI = { 1: '😞', 2: '😕', 3: '😐', 4: '🙂', 5: '😄' }

export default function InsightsView({ sessions, activeDates, categories, tags, dailyMeta = {} }) {
  const totalsByCategory = {}
  const totalsByTag = {}
  let totalMinutes = 0

  for (const s of sessions) {
    totalsByCategory[s.cat] = (totalsByCategory[s.cat] || 0) + s.minutes
    if (s.tag) totalsByTag[s.tag] = (totalsByTag[s.tag] || 0) + s.minutes
    totalMinutes += s.minutes
  }

  const streak = computeStreak(activeDates)
  const maxCat = Math.max(1, ...Object.values(totalsByCategory))
  const maxTag = Math.max(1, ...Object.values(totalsByTag))
  const tagsWithTime = Object.keys(totalsByTag)

  return (
    <div className="px-5 pb-28">
      <h2 className="font-display text-lg mb-4">Insights</h2>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <StatCard label="Total logged" value={`${(totalMinutes / 60).toFixed(1)}h`} />
        <StatCard label="Streak" value={`${streak} day${streak === 1 ? '' : 's'}`} icon={<Flame size={14} color="var(--lamp)" />} />
      </div>

      <Last7DaysMood dailyMeta={dailyMeta} />

      <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--ink-muted)' }}>By category</p>
      <div className="space-y-2.5 mb-6">
        {categories.map((c) => {
          const mins = totalsByCategory[c.id] || 0
          return (
            <div key={c.id}>
              <div className="flex justify-between text-xs mb-1">
                <span style={{ color: 'var(--ink-text)' }}>{c.label}</span>
                <span style={{ color: 'var(--ink-muted)' }}>{(mins / 60).toFixed(1)}h</span>
              </div>
              <div className="h-2 rounded-full" style={{ background: 'var(--ink-surface-2)' }}>
                <div className="h-2 rounded-full" style={{ width: `${(mins / maxCat) * 100}%`, background: c.color }} />
              </div>
            </div>
          )
        })}
      </div>

      {tagsWithTime.length > 0 && (
        <>
          <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--ink-muted)' }}>By tag</p>
          <div className="space-y-2.5">
            {tagsWithTime.map(tag => {
              const mins = totalsByTag[tag]
              return (
                <div key={tag}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{tag}</span>
                    <span style={{ color: 'var(--ink-muted)' }}>{(mins / 60).toFixed(1)}h</span>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: 'var(--ink-surface-2)' }}>
                    <div className="h-2 rounded-full" style={{ width: `${(mins / maxTag) * 100}%`, background: 'var(--grid)' }} />
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}

      {tagsWithTime.length === 0 && (
        <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>Tag some blocks (e.g. by subject or project) to see a breakdown here once you complete them.</p>
      )}
    </div>
  )
}

function StatCard({ label, value, icon }) {
  return (
    <div className="rounded-2xl p-4" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
      <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>{label}</p>
      <div className="flex items-center gap-1.5 mt-1">
        {icon}
        <p className="font-display text-2xl">{value}</p>
      </div>
    </div>
  )
}

function Last7DaysMood({ dailyMeta }) {
  const days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const key = d.toISOString().slice(0, 10)
    const mood = dailyMeta[key]?.reflection?.mood
    return { label: d.toLocaleDateString(undefined, { weekday: 'narrow' }), mood }
  })
  const hasAny = days.some(d => d.mood)
  if (!hasAny) return null
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--ink-muted)' }}>Mood, last 7 days</p>
      <div className="flex justify-between rounded-2xl p-3" style={{ background: 'var(--ink-surface)', border: '1px solid var(--ink-line)' }}>
        {days.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <span className="text-lg">{d.mood ? MOOD_EMOJI[d.mood] : '·'}</span>
            <span className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function computeStreak(activeDates) {
  const set = new Set(activeDates)
  let streak = 0
  let d = new Date()
  while (true) {
    const key = d.toISOString().slice(0, 10)
    if (set.has(key)) {
      streak++
      d.setDate(d.getDate() - 1)
    } else break
  }
  return streak
}
