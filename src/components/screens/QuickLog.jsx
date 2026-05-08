import { useState } from 'react'
import BottomNav, { SectionTabs } from '../BottomNav'
import { moods, symptomOptions } from '../../data/mockData'

const TRACK_TABS = [
  { id: 'quick-log', label: 'Quick Log' },
  { id: 'detailed', label: 'Full' },
  { id: 'symptom-history', label: 'History' },
]

export default function QuickLog({ onNavigate }) {
  const [selectedMood, setSelectedMood] = useState(null)
  const [energy, setEnergy] = useState(6)
  const [selectedSymptoms, setSelectedSymptoms] = useState(['Cramps'])
  const [notes, setNotes] = useState('')
  const [logged, setLogged] = useState(false)

  const toggleSymptom = (s) => {
    setSelectedSymptoms((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    )
  }

  const handleLog = () => {
    setLogged(true)
    setTimeout(() => {
      onNavigate('insights')
    }, 1400)
  }

  if (logged) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-cream screen-enter px-8 text-center">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
          style={{ background: 'linear-gradient(135deg, #E4572E, #F2B705)' }}
        >
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F7F3EF" strokeWidth="2.5" strokeLinecap="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="font-display text-2xl font-bold mb-2" style={{ color: '#1F2A44' }}>Logged ✦</h2>
        <p className="text-sm" style={{ color: '#A8A29E' }}>Nura is learning from today.</p>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-cream screen-enter">
      {/* Header */}
      <div className="flex-shrink-0 px-5 pt-4 pb-3 flex items-center gap-3" style={{ borderBottom: '1px solid #EDE6DF' }}>
        <button onClick={() => onNavigate('home')} className="p-1.5 rounded-xl" style={{ background: '#EDE6DF' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1F2A44" strokeWidth="2.2" strokeLinecap="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <div>
          <h2 className="font-display text-lg font-bold" style={{ color: '#1F2A44' }}>
            How are you feeling today?
          </h2>
          <p className="text-xs" style={{ color: '#A8A29E' }}>Day 14 · Ovulatory Phase</p>
        </div>
      </div>

      <SectionTabs tabs={TRACK_TABS} current="quick-log" onNavigate={onNavigate} />

      <div className="flex-1 overflow-y-auto phone-scroll px-5 py-4 space-y-5">

        {/* Mood selector */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4A2C2A' }}>Mood</p>
          <div className="flex justify-between">
            {moods.map((m) => (
              <button
                key={m.label}
                onClick={() => setSelectedMood(m.label)}
                className="flex flex-col items-center gap-1 transition-transform active:scale-90"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-all"
                  style={{
                    background: selectedMood === m.label ? '#E4572E' : '#EDE6DF',
                    transform: selectedMood === m.label ? 'scale(1.1)' : 'scale(1)',
                    boxShadow: selectedMood === m.label ? '0 4px 12px rgba(228,87,46,0.35)' : 'none',
                  }}
                >
                  {m.emoji}
                </div>
                <span className="text-[10px] font-medium" style={{ color: selectedMood === m.label ? '#E4572E' : '#A8A29E' }}>
                  {m.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Energy slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#4A2C2A' }}>Energy</p>
            <span className="text-sm font-bold" style={{ color: '#E4572E' }}>{energy}/10</span>
          </div>
          <div className="relative">
            <input
              type="range"
              min="1"
              max="10"
              value={energy}
              onChange={(e) => setEnergy(Number(e.target.value))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #E4572E ${(energy - 1) * 11.1}%, #EDE6DF ${(energy - 1) * 11.1}%)`,
                accentColor: '#E4572E',
              }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[10px]" style={{ color: '#A8A29E' }}>Drained</span>
            <span className="text-[10px]" style={{ color: '#A8A29E' }}>Full of life</span>
          </div>
        </div>

        {/* Symptom pills */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4A2C2A' }}>
            Symptoms today
          </p>
          <div className="flex flex-wrap gap-2">
            {symptomOptions.map((s) => {
              const active = selectedSymptoms.includes(s)
              return (
                <button
                  key={s}
                  onClick={() => toggleSymptom(s)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium transition-all active:scale-95"
                  style={{
                    background: active ? '#E4572E' : '#EDE6DF',
                    color: active ? '#F7F3EF' : '#4A2C2A',
                    border: active ? '1.5px solid #E4572E' : '1.5px solid transparent',
                  }}
                >
                  {active && '✓ '}{s}
                </button>
              )
            })}
          </div>
        </div>

        {/* Notes */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#4A2C2A' }}>Notes</p>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="What's on your mind today?"
            rows={3}
            className="w-full rounded-2xl px-4 py-3 text-sm resize-none outline-none"
            style={{
              background: '#EDE6DF',
              color: '#1F2A44',
              border: '1.5px solid transparent',
              fontFamily: 'Inter, sans-serif',
            }}
          />
        </div>

        {/* Detailed link */}
        <button
          onClick={() => onNavigate('detailed')}
          className="w-full text-center text-sm font-medium py-2 rounded-xl transition-colors"
          style={{ color: '#F27A1A', background: 'rgba(242,122,26,0.08)' }}
        >
          Add more detail →
        </button>

        {/* Log CTA */}
        <button
          onClick={handleLog}
          className="w-full py-4 rounded-2xl text-base font-semibold transition-transform active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #E4572E, #F27A1A)',
            color: '#F7F3EF',
            boxShadow: '0 6px 20px rgba(228,87,46,0.35)',
          }}
        >
          Log it ✦
        </button>

        <div style={{ height: 4 }} />
      </div>

      <BottomNav current="quick-log" onNavigate={onNavigate} />
    </div>
  )
}
