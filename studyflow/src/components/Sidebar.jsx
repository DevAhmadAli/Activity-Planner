import { CalendarDays, ListChecks, FlagTriangleRight, BarChart3, Settings, Circle } from 'lucide-react'

const NAV = [
  { key: 'today', label: 'Today', icon: CalendarDays },
  { key: 'planner', label: 'Planner', icon: ListChecks },
  { key: 'log', label: 'Log', icon: FlagTriangleRight },
  { key: 'insights', label: 'Insights', icon: BarChart3 },
  { key: 'settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ active, onChange }) {
  return (
    <aside
      className="hidden md:flex md:flex-col fixed left-0 top-0 bottom-0 w-56 px-4 py-6"
      style={{ borderRight: '1px solid var(--ink-line)', background: 'var(--ink-bg)' }}
    >
      <div className="flex items-center gap-2 px-2 mb-8">
        <Circle size={16} color="var(--grid)" fill="var(--grid)" fillOpacity={0.25} />
        <span className="font-display text-lg">StudyFlow</span>
      </div>

      <nav className="flex flex-col gap-1">
        {NAV.map(({ key, label, icon: Icon }) => {
          const isActive = active === key
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left transition-colors"
              style={{
                background: isActive ? 'var(--ink-surface-2)' : 'transparent',
                color: isActive ? 'var(--ink-text)' : 'var(--ink-muted)',
              }}
            >
              <Icon size={17} color={isActive ? 'var(--grid)' : 'var(--ink-muted)'} strokeWidth={isActive ? 2.2 : 1.8} />
              {label}
            </button>
          )
        })}
      </nav>

      <p className="mt-auto px-3 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
        Everything stays on this device.
      </p>
    </aside>
  )
}
