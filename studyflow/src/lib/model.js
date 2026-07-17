// ---- Starter templates --------------------------------------------------
// A template only seeds sensible defaults during onboarding — everything
// remains fully editable afterwards.

export const TEMPLATES = {
  student: {
    label: 'Student',
    blurb: 'Coursework, exam prep, and revision blocks',
    categories: [
      { id: 'study',  label: 'Study',    color: '#5b8def', dim: '#1c2a44' },
      { id: 'skill',  label: 'Skill / Course', color: '#45c9c0', dim: '#1f3d3a' },
      { id: 'anchor', label: 'Anchor',   color: '#c9a24b', dim: '#3a3320' },
      { id: 'life',   label: 'Personal', color: '#9a8cd6', dim: '#2c2740' },
    ],
    tags: ['Course A', 'Course B', 'Course C'],
  },
  professional: {
    label: 'Working professional',
    blurb: 'Deep work, meetings, and side projects',
    categories: [
      { id: 'deepwork', label: 'Deep work', color: '#5b8def', dim: '#1c2a44' },
      { id: 'meetings', label: 'Meetings',  color: '#45c9c0', dim: '#1f3d3a' },
      { id: 'anchor',   label: 'Anchor',    color: '#c9a24b', dim: '#3a3320' },
      { id: 'life',     label: 'Personal',  color: '#9a8cd6', dim: '#2c2740' },
    ],
    tags: ['Project A', 'Project B'],
  },
  blank: {
    label: 'Start blank',
    blurb: 'Set up categories yourself from scratch',
    categories: [
      { id: 'focus', label: 'Focus', color: '#5b8def', dim: '#1c2a44' },
      { id: 'life',  label: 'Personal', color: '#9a8cd6', dim: '#2c2740' },
    ],
    tags: [],
  },
}

export const CATEGORY_COLORS = [
  { color: '#5b8def', dim: '#1c2a44' },
  { color: '#45c9c0', dim: '#1f3d3a' },
  { color: '#c9a24b', dim: '#3a3320' },
  { color: '#9a8cd6', dim: '#2c2740' },
  { color: '#e8a33d', dim: '#4a3d24' },
  { color: '#d9756b', dim: '#3f2523' },
  { color: '#7fd17f', dim: '#22391f' },
  { color: '#e17fc4', dim: '#3a2436' },
]

// ---- Default power windows (24h HH:MM, repeats daily) -------------------
// Only used if the person turns on "I have scheduled power/internet cuts".
export const DEFAULT_POWER_WINDOWS = [
  { start: '00:00', end: '08:45', status: 'on' },
  { start: '08:45', end: '10:45', status: 'off' },
  { start: '10:45', end: '13:45', status: 'on' },
  { start: '13:45', end: '15:45', status: 'off' },
  { start: '15:45', end: '18:45', status: 'on' },
  { start: '18:45', end: '20:45', status: 'off' },
  { start: '20:45', end: '22:45', status: 'on' },
  { start: '22:45', end: '24:00', status: 'on' },
]

// ---- Recurring daily "anchors" (prayers, workouts, standups, meds...) ---
export const ANCHOR_PRESETS = {
  prayers: {
    label: 'Five daily prayers',
    items: [
      { name: 'Fajr', time: '05:30' },
      { name: 'Zuhr', time: '13:00' },
      { name: 'Asr', time: '16:30' },
      { name: 'Maghrib', time: '19:00' },
      { name: 'Isha', time: '20:30' },
    ],
  },
  fitness: {
    label: 'Workout + meals',
    items: [
      { name: 'Workout', time: '07:00' },
      { name: 'Lunch', time: '13:00' },
      { name: 'Dinner', time: '20:00' },
    ],
  },
  work: {
    label: 'Standup + check-ins',
    items: [
      { name: 'Daily standup', time: '09:30' },
      { name: 'Inbox check-in', time: '17:00' },
    ],
  },
}

// ---- Seed a starting day of tasks from a template ------------------------
export function seedTasksFromTemplate(templateKey, categories, anchors, wakeTime = '07:45', sleepTime = '23:30') {
  const cats = categories.length ? categories : TEMPLATES.blank.categories
  const byId = id => cats.find(c => c.id === id) || cats[0]
  const focusCat = byId('study') || byId('deepwork') || byId('focus') || cats[0]
  const skillCat = byId('skill') || byId('meetings') || cats[Math.min(1, cats.length - 1)]
  const lifeCat = byId('life') || cats.at(-1)

  const blocks = []
  let cursor = toMinutes(wakeTime)
  const end = toMinutes(sleepTime === '24:00' ? '23:59' : sleepTime)

  function push(title, catId, mins, needsInternet = false) {
    if (cursor >= end) return
    const start = fromMinutes(cursor)
    cursor = Math.min(cursor + mins, end)
    const endStr = fromMinutes(cursor)
    blocks.push({ id: `seed-${blocks.length}`, title, cat: catId, tag: '', start, end: endStr, needsInternet, done: false })
  }

  push('Morning routine', lifeCat.id, 30)
  push(`Focus block — ${focusCat.label}`, focusCat.id, 90)
  push('Short break', lifeCat.id, 15)
  push(`${skillCat.label} block`, skillCat.id, 75, true)
  push('Lunch', lifeCat.id, 45)
  push(`Focus block — ${focusCat.label}`, focusCat.id, 90)
  push('Break / walk', lifeCat.id, 30)
  push(`${skillCat.label} block`, skillCat.id, 60, true)
  push('Dinner', lifeCat.id, 45)
  push('Review + plan tomorrow', focusCat.id, 45)
  push('Wind down', lifeCat.id, 30)

  // insert anchors as their own blocks, sorted in
  for (const a of anchors) {
    blocks.push({
      id: `anchor-${a.name}`,
      title: a.name,
      cat: 'anchor',
      tag: '',
      start: a.time,
      end: fromMinutes(Math.min(toMinutes(a.time) + 15, 1439)),
      needsInternet: false,
      done: false,
    })
  }

  return blocks.sort((a, b) => toMinutes(a.start) - toMinutes(b.start))
}

// ---- Time helpers ---------------------------------------------------------
export function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export function fromMinutes(mins) {
  const h = Math.floor(mins / 60) % 24
  const m = mins % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export function nowMinutes(date = new Date()) {
  return date.getHours() * 60 + date.getMinutes()
}

export function formatHHMM(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m).padStart(2, '0')} ${period}`
}

export function powerStatusAt(windows, minutes) {
  for (const w of windows) {
    const s = toMinutes(w.start)
    const e = toMinutes(w.end === '24:00' ? '23:59' : w.end)
    if (minutes >= s && minutes <= e) return w.status
  }
  return 'on'
}

export function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

export function catById(categories, id) {
  return categories.find(c => c.id === id) || { id: 'anchor', label: 'Anchor', color: '#c9a24b', dim: '#3a3320' }
}
