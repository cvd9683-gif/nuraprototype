import BottomNav, { SectionTabs } from '../BottomNav'
import { symptomHistory } from '../../data/mockData'

const TRACK_TABS = [
  { id: 'quick-log', label: 'Quick Log' },
  { id: 'detailed', label: 'Full' },
  { id: 'symptom-history', label: 'History' },
]

function Timeline({ days, intensities }) {
  // Render a 28-day cycle strip with dots where the symptom was logged
  const cycleLen = 28
  return (
    <div className="flex items-center gap-[3px] mt-2">
      {Array.from({ length: cycleLen }, (_, i) => {
        const day = i + 1
        const idx = days.indexOf(day)
        const logged = idx >= 0
        const intensity = logged ? intensities[idx] : 0
        const h = logged ? 8 + intensity * 2 : 6
        return (
          <div
            key={day}
            className="flex-1 rounded-full"
            style={{
              height: h,
              background: logged ? '#E4572E' : '#EDE6DF',
              opacity: logged ? 0.3 + (intensity / 10) * 0.7 : 1,
            }}
            title={logged ? `Day ${day} · intensity ${intensity}/10` : `Day ${day}`}
          />
        )
      })}
    </div>
  )
}

export default function SymptomHistory({ onNavigate }) {
  return (
    <div className="h-full flex flex-col bg-cream screen-enter">
      {/* Header */}
      <div className="flex-shrink-0 px-5 pt-5 pb-4" style={{ borderBottom: '1px solid #EDE6DF' }}>
        <button onClick={() => onNavigate('home')} className="text-xs font-medium" style={{ color: '#A8A29E' }}>
          ← Dashboard
        </button>
        <h2 className="font-display text-2xl font-bold mt-2" style={{ color: '#1F2A44' }}>
          {symptomHistory.symptom}
        </h2>
        <p className="text-xs mt-1" style={{ color: '#A8A29E' }}>
          {symptomHistory.occurrences} logs · {symptomHistory.window}
        </p>
      </div>

      <SectionTabs tabs={TRACK_TABS} current="symptom-history" onNavigate={onNavigate} />

      <div className="flex-1 overflow-y-auto phone-scroll px-4 py-4 space-y-4">
        {/* Summary card */}
        <div className="rounded-2xl p-4" style={{ background: '#EDE6DF', borderLeft: '4px solid #E4572E' }}>
          <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#E4572E' }}>
            Summary
          </p>
          <p className="text-sm leading-relaxed" style={{ color: '#1F2A44' }}>
            {symptomHistory.summary}
          </p>
        </div>

        {/* Timeline by cycle */}
        <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4A2C2A' }}>
            By cycle
          </p>
          <div className="space-y-4">
            {symptomHistory.cycles.map((c) => (
              <div key={c.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold" style={{ color: '#1F2A44' }}>{c.label}</span>
                  <span className="text-[10px]" style={{ color: '#A8A29E' }}>
                    Day {c.days[0]} → Day {c.days[c.days.length - 1]}
                  </span>
                </div>
                <Timeline days={c.days} intensities={c.intensities} />
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 mt-4 pt-3" style={{ borderTop: '1px solid #EDE6DF' }}>
            <span className="text-[10px]" style={{ color: '#A8A29E' }}>Lighter</span>
            <div className="flex-1 h-1.5 rounded-full" style={{ background: 'linear-gradient(to right, rgba(228,87,46,0.25), #E4572E)' }} />
            <span className="text-[10px]" style={{ color: '#A8A29E' }}>Heavier</span>
          </div>
        </div>

        {/* Triggers */}
        <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4A2C2A' }}>
            Likely triggers
          </p>
          <div className="space-y-3">
            {symptomHistory.triggers.map((t) => (
              <div key={t.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs" style={{ color: '#1F2A44' }}>{t.label}</span>
                  <span className="text-xs font-bold" style={{ color: '#E4572E' }}>{t.correlation}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: '#EDE6DF' }}>
                  <div className="h-full rounded-full" style={{ width: `${t.correlation}%`, background: 'linear-gradient(to right, #E4572E, #F27A1A)' }} />
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] mt-3" style={{ color: '#A8A29E' }}>
            Based on your logs. Nura suggests — does not diagnose.
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={() => onNavigate('insights')}
          className="w-full py-3 rounded-2xl text-sm font-semibold"
          style={{ background: '#1F2A44', color: '#F7F3EF' }}
        >
          See full patterns →
        </button>

        <div style={{ height: 8 }} />
      </div>

      <BottomNav current="symptom-history" onNavigate={onNavigate} />
    </div>
  )
}
