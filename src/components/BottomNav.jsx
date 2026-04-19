const tabs = [
  {
    id: 'home',
    label: 'Home',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#E4572E' : '#A8A29E'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
        <path d="M9 21V12h6v9" />
      </svg>
    ),
  },
  {
    id: 'quick-log',
    label: 'Track',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#E4572E' : '#A8A29E'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5v14M5 12h14" />
        <circle cx="12" cy="12" r="9" />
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
    id: 'appointment',
    label: 'Prep',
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
  return (
    <div
      className="flex-shrink-0 bg-cream border-t border-beige flex items-center justify-around px-2 pb-2 pt-2"
      style={{ height: 64 }}
    >
      {tabs.map((tab) => {
        const active = current === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className="flex flex-col items-center gap-0.5 flex-1 py-1 transition-opacity"
            style={{ opacity: active ? 1 : 0.7 }}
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
