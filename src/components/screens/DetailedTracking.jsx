import { useState } from 'react'
import BottomNav, { SectionTabs } from '../BottomNav'
import { calendarDays } from '../../data/mockData'

const TRACK_TABS = [
  { id: 'quick-log', label: 'Quick Log' },
  { id: 'detailed', label: 'Full' },
  { id: 'symptom-history', label: 'History' },
]

const TABS = ['Cycle', 'Symptoms', 'Sleep', 'Mood']

const flowOptions = ['None', 'Spotting', 'Light', 'Medium', 'Heavy']
const physicalSymptoms = ['Cramps', 'Headache', 'Back pain', 'Bloating', 'Nausea', 'Tender breasts', 'Hot flashes', 'Acne']
const emotionalSymptoms = ['Anxious', 'Irritable', 'Sad', 'Happy', 'Calm', 'Overwhelmed', 'Brain fog', 'Mood swings']

const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

export default function DetailedTracking({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('Cycle')
  const [flow, setFlow] = useState('Light')
  const [selectedPhysical, setSelectedPhysical] = useState(['Cramps'])
  const [selectedEmotional, setSelectedEmotional] = useState([])
  const [sleep, setSleep] = useState(7)
  const [sleepQuality, setSleepQuality] = useState(3)
  const [saved, setSaved] = useState(false)

  const toggleItem = (arr, setArr, item) => {
    setArr((prev) => prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item])
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => onNavigate('quick-log'), 1200)
  }

  return (
    <div className="h-full flex flex-col bg-cream screen-enter">
      {/* Header */}
      <div
        className="flex-shrink-0 px-5 pt-4 pb-4"
        style={{ background: 'linear-gradient(135deg, #E4572E, #F27A1A)', borderRadius: '0 0 24px 24px' }}
      >
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => onNavigate('quick-log')} className="p-1.5 rounded-xl" style={{ background: 'rgba(247,243,239,0.2)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F7F3EF" strokeWidth="2.2" strokeLinecap="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div>
            <h2 className="font-display text-lg font-bold" style={{ color: '#F7F3EF' }}>Detailed Tracking</h2>
            <p className="text-xs" style={{ color: 'rgba(247,243,239,0.75)' }}>April 19 · Day 14</p>
          </div>
        </div>
        {/* Tabs */}
        <div className="flex gap-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 py-1.5 rounded-xl text-xs font-semibold transition-all"
              style={{
                background: activeTab === tab ? '#F7F3EF' : 'rgba(247,243,239,0.18)',
                color: activeTab === tab ? '#E4572E' : 'rgba(247,243,239,0.85)',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <SectionTabs tabs={TRACK_TABS} current="detailed" onNavigate={onNavigate} />

      <div className="flex-1 overflow-y-auto phone-scroll px-5 py-4 space-y-4">

        {/* CYCLE TAB */}
        {activeTab === 'Cycle' && (
          <>
            {/* Mini calendar */}
            <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold" style={{ color: '#1F2A44' }}>April 2026</span>
                <div className="flex gap-2">
                  <button style={{ color: '#A8A29E' }}>‹</button>
                  <button style={{ color: '#A8A29E' }}>›</button>
                </div>
              </div>
              {/* Weekday headers */}
              <div className="grid grid-cols-7 mb-1">
                {weekdays.map((d, i) => (
                  <div key={i} className="text-center text-[10px] font-semibold pb-1" style={{ color: '#A8A29E' }}>{d}</div>
                ))}
              </div>
              {/* Day grid */}
              <div className="grid grid-cols-7 gap-y-1">
                {/* offset for April (starts Wednesday = 3) */}
                {Array.from({ length: 2 }).map((_, i) => <div key={`pad-${i}`} />)}
                {calendarDays.map(({ day, hasFlow, hasSymptom, isToday }) => (
                  <div key={day} className="flex items-center justify-center">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-medium relative"
                      style={{
                        background: isToday ? '#E4572E' : hasFlow ? 'rgba(228,87,46,0.15)' : 'transparent',
                        color: isToday ? '#F7F3EF' : '#1F2A44',
                        fontWeight: isToday ? 700 : 400,
                      }}
                    >
                      {day}
                      {hasSymptom && !isToday && (
                        <div className="absolute bottom-0.5 w-1 h-1 rounded-full" style={{ background: '#F27A1A' }} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {/* Legend */}
              <div className="flex gap-4 mt-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(228,87,46,0.3)' }} />
                  <span className="text-[10px]" style={{ color: '#A8A29E' }}>Flow</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ background: '#F27A1A' }} />
                  <span className="text-[10px]" style={{ color: '#A8A29E' }}>Symptom</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ background: '#E4572E' }} />
                  <span className="text-[10px]" style={{ color: '#A8A29E' }}>Today</span>
                </div>
              </div>
            </div>

            {/* Flow intensity */}
            <div className="rounded-2xl p-4" style={{ background: '#EDE6DF' }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4A2C2A' }}>
                Flow intensity
              </p>
              <div className="flex gap-2">
                {flowOptions.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFlow(f)}
                    className="flex-1 py-2 rounded-xl text-xs font-semibold transition-all"
                    style={{
                      background: flow === f ? '#E4572E' : '#F7F3EF',
                      color: flow === f ? '#F7F3EF' : '#4A2C2A',
                    }}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Cycle day info */}
            <div className="rounded-2xl p-4 flex items-center justify-between" style={{ background: '#1F2A44' }}>
              <div>
                <p className="text-xs" style={{ color: 'rgba(247,243,239,0.6)' }}>Cycle day</p>
                <p className="text-2xl font-bold font-display" style={{ color: '#F7F3EF' }}>14 <span className="text-sm font-normal" style={{ color: 'rgba(247,243,239,0.5)' }}>of 28</span></p>
              </div>
              <div className="text-right">
                <p className="text-xs" style={{ color: 'rgba(247,243,239,0.6)' }}>Phase</p>
                <p className="text-sm font-semibold" style={{ color: '#F27A1A' }}>Ovulatory</p>
              </div>
            </div>
          </>
        )}

        {/* SYMPTOMS TAB */}
        {activeTab === 'Symptoms' && (
          <>
            <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4A2C2A' }}>Physical</p>
              <div className="flex flex-wrap gap-2">
                {physicalSymptoms.map((s) => {
                  const active = selectedPhysical.includes(s)
                  return (
                    <button
                      key={s}
                      onClick={() => toggleItem(selectedPhysical, setSelectedPhysical, s)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium"
                      style={{
                        background: active ? '#E4572E' : '#EDE6DF',
                        color: active ? '#F7F3EF' : '#4A2C2A',
                      }}
                    >
                      {s}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4A2C2A' }}>Emotional</p>
              <div className="flex flex-wrap gap-2">
                {emotionalSymptoms.map((s) => {
                  const active = selectedEmotional.includes(s)
                  return (
                    <button
                      key={s}
                      onClick={() => toggleItem(selectedEmotional, setSelectedEmotional, s)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium"
                      style={{
                        background: active ? '#F27A1A' : '#EDE6DF',
                        color: active ? '#F7F3EF' : '#4A2C2A',
                      }}
                    >
                      {s}
                    </button>
                  )
                })}
              </div>
            </div>
          </>
        )}

        {/* SLEEP TAB */}
        {activeTab === 'Sleep' && (
          <>
            <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#4A2C2A' }}>Hours slept</p>
                <span className="text-lg font-bold font-display" style={{ color: '#E4572E' }}>{sleep}h</span>
              </div>
              <input
                type="range" min="3" max="12" value={sleep}
                onChange={(e) => setSleep(Number(e.target.value))}
                className="w-full" style={{ accentColor: '#E4572E' }}
              />
              <div className="flex justify-between mt-1">
                <span className="text-[10px]" style={{ color: '#A8A29E' }}>3h</span>
                <span className="text-[10px]" style={{ color: '#A8A29E' }}>12h</span>
              </div>
            </div>
            <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4A2C2A' }}>Sleep quality</p>
              <div className="flex justify-between">
                {['😴', '😐', '🙂', '😊', '✨'].map((e, i) => (
                  <button
                    key={i}
                    onClick={() => setSleepQuality(i + 1)}
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                    style={{ background: sleepQuality === i + 1 ? '#E4572E' : '#EDE6DF' }}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl p-4" style={{ background: '#EDE6DF' }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#4A2C2A' }}>Notes</p>
              <textarea
                placeholder="Woke up early, felt rested..."
                rows={2}
                className="w-full rounded-xl px-3 py-2 text-sm resize-none outline-none"
                style={{ background: '#F7F3EF', color: '#1F2A44', fontFamily: 'Inter, sans-serif' }}
              />
            </div>
          </>
        )}

        {/* MOOD TAB */}
        {activeTab === 'Mood' && (
          <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4A2C2A' }}>Overall mood today</p>
            <div className="grid grid-cols-3 gap-2">
              {['Calm', 'Anxious', 'Happy', 'Sad', 'Irritable', 'Content', 'Hopeful', 'Tired', 'Energized'].map((m) => (
                <button
                  key={m}
                  className="py-2 rounded-xl text-xs font-medium"
                  style={{ background: '#EDE6DF', color: '#4A2C2A' }}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Save button */}
        <button
          onClick={handleSave}
          className="w-full py-4 rounded-2xl text-base font-semibold transition-transform active:scale-95"
          style={{
            background: saved ? '#A8A29E' : 'linear-gradient(135deg, #E4572E, #F27A1A)',
            color: '#F7F3EF',
          }}
        >
          {saved ? 'Saved ✓' : 'Save entry'}
        </button>

        <div style={{ height: 4 }} />
      </div>

      <BottomNav current="quick-log" onNavigate={onNavigate} />
    </div>
  )
}
