import BottomNav, { SectionTabs } from '../BottomNav'
import { energyTrend, symptomFrequency, aiInsights } from '../../data/mockData'

const INSIGHT_TABS = [
  { id: 'insights', label: 'AI Insight' },
  { id: 'chat', label: 'Ask Nura' },
]

function EnergyChart({ data }) {
  const w = 295
  const h = 80
  const max = 10
  const min = 1
  const range = max - min
  const step = w / (data.length - 1)

  const points = data.map((v, i) => {
    const x = i * step
    const y = h - ((v - min) / range) * h
    return `${x},${y}`
  }).join(' ')

  // Fill area under the line
  const areaPoints = `0,${h} ${points} ${w},${h}`

  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h + 10}`} preserveAspectRatio="none" style={{ height: 80 }}>
      <defs>
        <linearGradient id="energy-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4572E" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#E4572E" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill="url(#energy-fill)" />
      <polyline
        points={points}
        fill="none"
        stroke="#E4572E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Today dot */}
      {(() => {
        const todayIdx = 18
        const x = todayIdx * step
        const y = h - ((data[todayIdx] - min) / range) * h
        return <circle cx={x} cy={y} r="4" fill="#E4572E" />
      })()}
    </svg>
  )
}

function SymptomBar({ name, count, max }) {
  const pct = (count / max) * 100
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-medium w-24 flex-shrink-0" style={{ color: '#1F2A44' }}>{name}</span>
      <div className="flex-1 rounded-full overflow-hidden" style={{ height: 8, background: '#EDE6DF' }}>
        <div
          className="h-full rounded-full"
          style={{ width: `${pct}%`, background: 'linear-gradient(to right, #E4572E, #F27A1A)' }}
        />
      </div>
      <span className="text-xs w-8 text-right" style={{ color: '#A8A29E' }}>{count}d</span>
    </div>
  )
}

export default function Insights({ onNavigate }) {
  const maxCount = symptomFrequency[0].count

  return (
    <div className="h-full flex flex-col bg-cream screen-enter">
      {/* Header */}
      <div
        className="flex-shrink-0 px-5 pt-4 pb-5 relative overflow-hidden"
        style={{ background: '#1F2A44', borderRadius: '0 0 24px 24px' }}
      >
        {/* Decorative blobs */}
        <div
          className="absolute top-[-30px] right-[-30px] w-28 h-28 rounded-full opacity-20"
          style={{ background: '#F2B705' }}
        />
        <div
          className="absolute bottom-[-20px] right-[60px] w-16 h-16 rounded-full opacity-10"
          style={{ background: '#E4572E' }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl font-bold" style={{ color: '#F7F3EF' }}>
                Your patterns ✦
              </h2>
              <p className="text-xs mt-0.5" style={{ color: 'rgba(247,243,239,0.55)' }}>April 2026 · 24 days logged</p>
            </div>
            <button
              className="px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1"
              style={{ background: 'rgba(247,243,239,0.12)', color: 'rgba(247,243,239,0.8)' }}
            >
              This month ↓
            </button>
          </div>
        </div>
      </div>

      <SectionTabs tabs={INSIGHT_TABS} current="insights" onNavigate={onNavigate} />

      <div className="flex-1 overflow-y-auto phone-scroll px-4 py-4 space-y-4">

        {/* AI insight callout */}
        {aiInsights.map((insight, i) => (
          <div
            key={i}
            className="rounded-2xl p-4 relative overflow-hidden"
            style={{
              background: i === 0 ? '#E4572E' : '#EDE6DF',
              border: i === 0 ? 'none' : '1px solid #D9D1C9',
            }}
          >
            {i === 0 && (
              <>
                <div className="absolute top-[-20px] right-[-20px] w-24 h-24 rounded-full opacity-15" style={{ background: '#F2B705' }} />
                <div className="absolute bottom-[-10px] left-[40%] w-16 h-16 rounded-full opacity-10" style={{ background: '#4A2C2A' }} />
              </>
            )}
            <div className="relative z-10">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: i === 0 ? 'rgba(247,243,239,0.7)' : '#A8A29E' }}>
                  Nura insight
                </span>
              </div>
              <p className="text-xs font-bold mb-1" style={{ color: i === 0 ? '#F7F3EF' : '#1F2A44' }}>{insight.title}</p>
              <p className="text-sm leading-relaxed" style={{ color: i === 0 ? 'rgba(247,243,239,0.88)' : '#4A2C2A' }}>
                {insight.body}
              </p>
            </div>
          </div>
        ))}

        {/* Energy chart */}
        <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#4A2C2A' }}>Energy · 30 days</p>
            <span className="text-xs font-bold" style={{ color: '#E4572E' }}>avg 6.2</span>
          </div>
          <EnergyChart data={energyTrend} />
          <div className="flex justify-between mt-2">
            <span className="text-[10px]" style={{ color: '#A8A29E' }}>Mar 20</span>
            <span className="text-[10px] font-medium" style={{ color: '#E4572E' }}>Today</span>
            <span className="text-[10px]" style={{ color: '#A8A29E' }}>Apr 19</span>
          </div>
        </div>

        {/* Symptom frequency */}
        <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#4A2C2A' }}>
            Symptom frequency
          </p>
          <div className="space-y-3">
            {symptomFrequency.map((s) => (
              <SymptomBar key={s.name} {...s} max={maxCount} />
            ))}
          </div>
        </div>

        {/* Phase summary */}
        <div className="rounded-2xl p-4" style={{ background: '#4A2C2A' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#F2B705' }}>
            This cycle at a glance
          </p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Days logged', value: '24' },
              { label: 'Avg energy', value: '6.2' },
              { label: 'Avg sleep', value: '7.1h' },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <p className="font-display text-2xl font-bold" style={{ color: '#F7F3EF' }}>{value}</p>
                <p className="text-[10px] mt-0.5" style={{ color: 'rgba(247,243,239,0.55)' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action row — drives Flow B (Insight → Doctor Summary) and Chat */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => onNavigate('chat')}
            className="py-3 rounded-2xl text-xs font-semibold flex items-center justify-center gap-1.5"
            style={{ background: '#F7F3EF', color: '#E4572E', border: '1.5px solid #E4572E' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
            Ask Nura
          </button>
          <button
            onClick={() => onNavigate('appointment')}
            className="py-3 rounded-2xl text-xs font-semibold flex items-center justify-center gap-1.5"
            style={{ background: '#E4572E', color: '#F7F3EF' }}
          >
            Share with doctor →
          </button>
        </div>

        <div style={{ height: 8 }} />
      </div>

      <BottomNav current="insights" onNavigate={onNavigate} />
    </div>
  )
}
