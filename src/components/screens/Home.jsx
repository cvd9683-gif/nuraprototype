import NuraOrchid from '../NuraOrchid'
import BottomNav from '../BottomNav'
import { user, todayInsight, focusItems, reminders, recentLogs, appointment } from '../../data/mockData'

export default function Home({ onNavigate }) {
  const phaseColors = {
    Ovulatory: { bg: '#F27A1A', text: '#F7F3EF' },
    Follicular: { bg: '#F2B705', text: '#4A2C2A' },
    Luteal: { bg: '#4A2C2A', text: '#F7F3EF' },
    Menstrual: { bg: '#E4572E', text: '#F7F3EF' },
  }
  const phase = phaseColors[user.phase] || phaseColors.Ovulatory

  return (
    <div className="h-full flex flex-col bg-cream screen-enter">

      {/* Header arch — inspired by the sketch's orchid-dome */}
      <div className="relative flex-shrink-0 overflow-hidden" style={{ paddingBottom: 28 }}>
        {/* Warm arch background */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(160deg, #E4572E 0%, #F27A1A 60%, #F2B705 100%)',
            borderBottomLeftRadius: '60% 40%',
            borderBottomRightRadius: '60% 40%',
          }}
        />
        {/* Grain on header */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ mixBlendMode: 'overlay', opacity: 0.2 }}
        >
          <filter id="gh">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#gh)" />
        </svg>

        <div className="relative z-10 px-5 pt-3">
          {/* Orchid mascot — centered, blooms on mount */}
          <div className="flex justify-center mb-2">
            <NuraOrchid size={54} animate />
          </div>
          {/* Greeting */}
          <h2 className="font-display text-center text-2xl font-bold" style={{ color: '#F7F3EF' }}>
            Good morning, {user.name} ✦
          </h2>
          {/* Phase badge */}
          <div className="flex justify-center mt-2">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full tracking-wide"
              style={{ background: 'rgba(247,243,239,0.22)', color: '#F7F3EF', border: '1px solid rgba(247,243,239,0.3)' }}
            >
              Day {user.cycleDay} · {user.phase} Phase
            </span>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto phone-scroll px-4 pt-4 pb-2 space-y-3">

        {/* AI insight card */}
        <div
          className="rounded-2xl p-4 relative overflow-hidden"
          style={{ background: '#EDE6DF', borderLeft: '4px solid #E4572E' }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: '#E4572E' }}>
            Nura noticed
          </p>
          <p className="text-sm leading-relaxed font-medium" style={{ color: '#1F2A44' }}>
            {todayInsight.text}
          </p>
          {/* Log button */}
          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={() => onNavigate('quick-log')}
              className="px-5 py-2 rounded-xl text-sm font-semibold transition-transform active:scale-95"
              style={{ background: '#E4572E', color: '#F7F3EF' }}
            >
              Log now
            </button>
            <span className="text-xs" style={{ color: '#A8A29E' }}>
              Last log: {user.lastLog}
            </span>
          </div>
        </div>

        {/* Focus checklist */}
        <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4A2C2A' }}>
            Focus
          </p>
          <div className="space-y-2">
            {focusItems.map((item) => (
              <label key={item.id} className="flex items-center gap-3 cursor-pointer">
                <div
                  className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-colors"
                  style={{
                    background: item.done ? '#E4572E' : 'transparent',
                    border: item.done ? '2px solid #E4572E' : '2px solid #A8A29E',
                  }}
                >
                  {item.done && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l2.5 2.5L9 1" stroke="#F7F3EF" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
                <span
                  className="text-sm font-medium"
                  style={{
                    color: item.done ? '#A8A29E' : '#1F2A44',
                    textDecoration: item.done ? 'line-through' : 'none',
                  }}
                >
                  {item.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Reminders */}
        <div className="rounded-2xl p-4" style={{ background: '#1F2A44' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#F2B705' }}>
            Reminders
          </p>
          <div className="space-y-2">
            {reminders.map((r) => (
              <div key={r.id} className="flex items-start gap-2">
                <span style={{ color: '#F27A1A', marginTop: 1 }}>•</span>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(247,243,239,0.85)' }}>
                  {r.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent log preview */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-2 px-1" style={{ color: '#A8A29E' }}>
            Recent
          </p>
          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #EDE6DF' }}>
            {recentLogs.slice(0, 2).map((log, i) => (
              <div
                key={i}
                className="px-4 py-3 flex items-center justify-between"
                style={{
                  background: i % 2 === 0 ? '#F7F3EF' : '#EDE6DF',
                  borderBottom: i === 0 ? '1px solid #EDE6DF' : 'none',
                }}
              >
                <div>
                  <p className="text-xs font-medium" style={{ color: '#A8A29E' }}>{log.date}</p>
                  <p className="text-sm font-medium mt-0.5" style={{ color: '#1F2A44' }}>
                    {log.mood} · {log.energy}/10 energy · {log.sleep} sleep
                  </p>
                  <div className="flex gap-1 mt-1 flex-wrap">
                    {log.symptoms.map((s) => (
                      <span
                        key={s}
                        className="text-[10px] px-2 py-0.5 rounded-full"
                        style={{ background: '#EDE6DF', color: '#4A2C2A', border: '1px solid #A8A29E' }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* Appointment card */}
        <button
          onClick={() => onNavigate('appointment')}
          className="w-full rounded-2xl p-4 flex items-center gap-4 transition-transform active:scale-95 text-left"
          style={{ background: '#F2B705' }}
        >
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(74,44,42,0.15)' }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4A2C2A" strokeWidth="2" strokeLinecap="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold" style={{ color: '#4A2C2A', opacity: 0.7 }}>
              In {appointment.daysAway} days
            </p>
            <p className="text-sm font-bold" style={{ color: '#4A2C2A' }}>
              {appointment.doctor}
            </p>
            <p className="text-xs" style={{ color: '#4A2C2A', opacity: 0.8 }}>
              {appointment.date} · {appointment.time} — Prep your summary →
            </p>
          </div>
        </button>

        {/* Spacer for nav */}
        <div style={{ height: 8 }} />
      </div>

      <BottomNav current="home" onNavigate={onNavigate} />
    </div>
  )
}
