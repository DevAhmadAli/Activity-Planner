import { useEffect } from 'react'
import { useLocalStorage } from './lib/useLocalStorage'
import { TEMPLATES, seedTasksFromTemplate, toMinutes, todayStr } from './lib/model'
import Onboarding from './components/Onboarding'
import TopBar from './components/TopBar'
import TabBar from './components/TabBar'
import Sidebar from './components/Sidebar'
import TodayView from './components/TodayView'
import PlannerView from './components/PlannerView'
import LogView from './components/LogView'
import InsightsView from './components/InsightsView'
import SettingsView from './components/SettingsView'

function defaultPlan() {
  const phases = [
    ...Array(5).fill('Review'),
    ...Array(5).fill('Depth & Application'),
    ...Array(5).fill('Exam Drilling'),
  ]
  return phases.map((phase, i) => ({ day: i + 1, phase, focus: '', lighter: [7, 14].includes(i + 1) }))
}

export default function App() {
  const [onboarded, setOnboarded] = useLocalStorage('sf-onboarded', false)
  const [tab, setTab] = useLocalStorage('sf-tab', 'today')

  const [categories, setCategories] = useLocalStorage('sf-categories', TEMPLATES.student.categories)
  const [tags, setTags] = useLocalStorage('sf-tags', TEMPLATES.student.tags)
  const [powerEnabled, setPowerEnabled] = useLocalStorage('sf-power-enabled', false)
  const [windows, setWindows] = useLocalStorage('sf-windows', [])
  const [anchorsEnabled, setAnchorsEnabled] = useLocalStorage('sf-anchors-enabled', false)
  const [anchors, setAnchors] = useLocalStorage('sf-anchors', [])
  const [templateKey, setTemplateKey] = useLocalStorage('sf-template', 'student')

  const [tasksByDate, setTasksByDate] = useLocalStorage('sf-tasks', {})
  const [plan, setPlan] = useLocalStorage('sf-plan', defaultPlan())
  const [errorLog, setErrorLog] = useLocalStorage('sf-errorlog', [])
  const [sessions, setSessions] = useLocalStorage('sf-sessions', [])
  const [activeDates, setActiveDates] = useLocalStorage('sf-activedates', [])
  const [dailyMeta, setDailyMeta] = useLocalStorage('sf-dailymeta', {})

  const date = todayStr()
  const dateLabel = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })

  useEffect(() => {
    if (onboarded && !tasksByDate[date]) {
      const seeded = seedTasksFromTemplate(templateKey, categories, anchorsEnabled ? anchors : [])
      setTasksByDate({ ...tasksByDate, [date]: seeded })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, onboarded])

  function handleOnboardingComplete(config) {
    setTemplateKey(config.templateKey)
    setCategories(config.categories)
    setTags(config.tags)
    setPowerEnabled(config.powerEnabled)
    setWindows(config.windows)
    setAnchorsEnabled(config.anchorsEnabled)
    setAnchors(config.anchors)
    const seeded = seedTasksFromTemplate(config.templateKey, config.categories, config.anchorsEnabled ? config.anchors : [])
    setTasksByDate({ [date]: seeded })
    setOnboarded(true)
  }

  const tasks = tasksByDate[date] || []
  const todayMeta = dailyMeta[date] || {}

  function setTasks(nextTasksOrFn) {
    const prev = tasksByDate[date] || []
    const next = typeof nextTasksOrFn === 'function' ? nextTasksOrFn(prev) : nextTasksOrFn

    const prevDone = new Set(prev.filter(t => t.done).map(t => t.id))
    const newlyDone = next.filter(t => t.done && !prevDone.has(t.id))
    if (newlyDone.length) {
      const newSessions = newlyDone.map(t => ({
        id: `s-${t.id}-${Date.now()}`,
        date,
        cat: t.cat,
        tag: t.tag,
        minutes: Math.max(5, toMinutes(t.end === '24:00' ? '23:59' : t.end) - toMinutes(t.start)),
      }))
      setSessions([...sessions, ...newSessions])
      if (!activeDates.includes(date)) setActiveDates([...activeDates, date])
    }

    setTasksByDate({ ...tasksByDate, [date]: next })
  }

  function setIntention(text) {
    setDailyMeta({ ...dailyMeta, [date]: { ...todayMeta, intention: text } })
  }
  function setReflection(val) {
    setDailyMeta({ ...dailyMeta, [date]: { ...todayMeta, reflection: val } })
  }

  function handleExport() {
    const data = { categories, tags, powerEnabled, windows, anchorsEnabled, anchors, tasksByDate, plan, errorLog, sessions, activeDates, templateKey, dailyMeta }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `studyflow-backup-${date}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function handleImport(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result)
        if (data.categories) setCategories(data.categories)
        if (data.tags) setTags(data.tags)
        if (typeof data.powerEnabled === 'boolean') setPowerEnabled(data.powerEnabled)
        if (data.windows) setWindows(data.windows)
        if (typeof data.anchorsEnabled === 'boolean') setAnchorsEnabled(data.anchorsEnabled)
        if (data.anchors) setAnchors(data.anchors)
        if (data.tasksByDate) setTasksByDate(data.tasksByDate)
        if (data.plan) setPlan(data.plan)
        if (data.errorLog) setErrorLog(data.errorLog)
        if (data.sessions) setSessions(data.sessions)
        if (data.activeDates) setActiveDates(data.activeDates)
        if (data.dailyMeta) setDailyMeta(data.dailyMeta)
      } catch {
        alert('Could not read that file — make sure it is a StudyFlow export.')
      }
    }
    reader.readAsText(file)
  }

  if (!onboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />
  }

  return (
    <div style={{ background: 'var(--ink-bg)' }} className="min-h-screen">
      <Sidebar active={tab} onChange={setTab} />
      <div className="md:ml-56">
        <div className="max-w-md md:max-w-2xl mx-auto md:px-8 md:py-2">
          <TopBar windows={windows} powerEnabled={powerEnabled} />
          {tab === 'today' && (
            <TodayView
              tasks={tasks} setTasks={setTasks} windows={windows} powerEnabled={powerEnabled}
              categories={categories} tags={tags} dateLabel={dateLabel}
              intention={todayMeta.intention} onIntentionChange={setIntention}
              reflection={todayMeta.reflection} onReflectionChange={setReflection}
            />
          )}
          {tab === 'planner' && <PlannerView plan={plan} setPlan={setPlan} />}
          {tab === 'log' && <LogView entries={errorLog} setEntries={setErrorLog} tags={tags} />}
          {tab === 'insights' && <InsightsView sessions={sessions} activeDates={activeDates} categories={categories} tags={tags} dailyMeta={dailyMeta} />}
          {tab === 'settings' && (
            <SettingsView
              categories={categories} setCategories={setCategories}
              tags={tags} setTags={setTags}
              powerEnabled={powerEnabled} setPowerEnabled={setPowerEnabled}
              windows={windows} setWindows={setWindows}
              anchorsEnabled={anchorsEnabled} setAnchorsEnabled={setAnchorsEnabled}
              anchors={anchors} setAnchors={setAnchors}
              onExport={handleExport} onImport={handleImport}
            />
          )}
        </div>
      </div>
      <TabBar active={tab} onChange={setTab} />
    </div>
  )
}
