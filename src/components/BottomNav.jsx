// Bottom nav — 4 sections, section-aware active state
const SECTIONS = {
  home: 'dashboard',
  'quick-log': 'track',
  detailed: 'track',
  'symptom-history': 'track',
  insights: 'insights',
  chat: 'insights',
  appointment: 'doctor',
  'post-visit': 'doctor',
}

// Default landing screen when a tab is tapped
const TAB_DEFAULTS = {
  dashboard: 'home',
  track: 'quick-log',
  insights: 'insights',
  doctor: 'appointment',
}

const tabs = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#E4572E' : '#A8A29E'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
        <path d="M9 21V12h6v9" />
      </svg>
    ),
  },
  {
    id: 'track',
    label: 'Track',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#E4572E' : '#A8A29E'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
  },
  {
    id: 'insights',
    label: 'Insights',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#E4572E' : '#A8A29E'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id: 'doctor',
    label: 'Doctor',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#E4572E' : '#A8A29E'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
]

export default function BottomNav({ current, onNavigate }) {
  const activeTab = SECTIONS[current] || 'dashboard'
  return (
    <div
      className="flex-shrink-0 flex items-center justify-around px-2 pb-2 pt-2"
      style={{ height: 64, background: '#F7F3EF', borderTop: '1px solid #EDE6DF' }}
    >
      {tabs.map((tab) => {
        const active = activeTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(TAB_DEFAULTS[tab.id])}
            className="flex flex-col items-center gap-0.5 flex-1 py-1 transition-opacity"
            style={{ opacity: active ? 1 : 0.75 }}
          >
            {tab.icon(active)}
            <span
              className="text-[10px] font-medium tracking-wide"
              style={{ color: active ? '#E4572E' : '#A8A29E' }}
            >
              {tab.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

// Sub-nav for Track / Insights / Doctor — shown at top of each section
export function SectionTabs({ tabs, current, onNavigate }) {
  return (
    <div
      className="flex-shrink-0 flex gap-2 px-4 py-3"
      style={{ background: '#F7F3EF', borderBottom: '1px solid #EDE6DF' }}
    >
      {tabs.map((t) => {
        const active = current === t.id
        return (
          <button
            key={t.id}
            onClick={() => onNavigate(t.id)}
            className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all"
            style={{
              background: active ? '#E4572E' : 'transparent',
              color: active ? '#F7F3EF' : '#6b5e50',
              border: active ? 'none' : '1px solid #EDE6DF',
            }}
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}
