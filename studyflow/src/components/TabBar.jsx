import { CalendarDays, ListChecks, FlagTriangleRight, BarChart3, Settings } from 'lucide-react'

const TABS = [
  { key: 'today', label: 'Today', icon: CalendarDays },
  { key: 'planner', label: 'Planner', icon: ListChecks },
  { key: 'log', label: 'Log', icon: FlagTriangleRight },
  { key: 'insights', label: 'Insights', icon: BarChart3 },
  { key: 'settings', label: 'Settings', icon: Settings },
]

export default function TabBar({ active, onChange }) {
  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 border-t backdrop-blur z-40"
      style={{ background: 'rgba(18,21,27,0.92)', borderColor: 'var(--ink-line)' }}
    >
      <div className="max-w-md mx-auto grid grid-cols-5">
        {TABS.map(({ key, label, icon: Icon }) => {
          const isActive = active === key
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              className="flex flex-col items-center gap-1 py-2.5"
            >
              <Icon size={19} color={isActive ? 'var(--grid)' : 'var(--ink-muted)'} strokeWidth={isActive ? 2.4 : 1.8} />
              <span
                className="text-[10px] font-medium"
                style={{ color: isActive ? 'var(--grid)' : 'var(--ink-muted)' }}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
