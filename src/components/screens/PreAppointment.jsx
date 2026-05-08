import { useState } from 'react'
import BottomNav, { SectionTabs } from '../BottomNav'
import { appointment, appointmentSummary } from '../../data/mockData'

const DOCTOR_TABS = [
  { id: 'appointment', label: 'Next Visit' },
  { id: 'post-visit', label: 'Past Visit' },
]

export default function PreAppointment({ onNavigate }) {
  const [checkedQuestions, setCheckedQuestions] = useState([])

  const toggleQ = (i) => {
    setCheckedQuestions((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i])
  }

  return (
    <div className="h-full flex flex-col bg-cream screen-enter">
      {/* Header */}
      <div
        className="flex-shrink-0 px-5 pt-4 pb-5 relative overflow-hidden"
        style={{ background: 'linear-gradient(140deg, #1F2A44 0%, #4A2C2A 100%)', borderRadius: '0 0 28px 28px' }}
      >
        {/* Decorative elements */}
        <div className="absolute top-[-10px] right-[-10px] w-28 h-28 rounded-full opacity-10" style={{ background: '#F2B705' }} />
        <div className="absolute bottom-[-15px] left-[-15px] w-20 h-20 rounded-full opacity-08" style={{ background: '#E4572E' }} />

        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'rgba(247,243,239,0.5)' }}>
            Visit prep
          </p>
          <h2 className="font-display text-xl font-bold leading-tight" style={{ color: '#F7F3EF' }}>
            Your health story ✦
          </h2>

          {/* Doctor badge */}
          <div className="flex items-center gap-3 mt-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(242,183,5,0.2)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F2B705" strokeWidth="2" strokeLinecap="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: '#F7F3EF' }}>{appointment.doctor}</p>
              <p className="text-xs" style={{ color: 'rgba(247,243,239,0.6)' }}>
                {appointment.date} · {appointment.time} — In {appointment.daysAway} days
              </p>
            </div>
          </div>
        </div>
      </div>

      <SectionTabs tabs={DOCTOR_TABS} current="appointment" onNavigate={onNavigate} />

      <div className="flex-1 overflow-y-auto phone-scroll px-4 py-4 space-y-3">

        {/* Overview card */}
        <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#E4572E' }} />
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: '#E4572E' }}>
              What's been happening
            </p>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: '#4A2C2A' }}>
            {appointmentSummary.overview}
          </p>
        </div>

        {/* Patterns card */}
        <div className="rounded-2xl p-4" style={{ background: '#EDE6DF' }}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#F27A1A' }} />
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: '#F27A1A' }}>
              Patterns we noticed
            </p>
          </div>
          <div className="space-y-2">
            {appointmentSummary.patterns.map((p, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-xs mt-0.5" style={{ color: '#F27A1A' }}>→</span>
                <p className="text-sm leading-snug" style={{ color: '#1F2A44' }}>{p}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Questions card */}
        <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#F2B705' }} />
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: '#4A2C2A' }}>
              Questions worth asking
            </p>
          </div>
          <div className="space-y-3">
            {appointmentSummary.questions.map((q, i) => (
              <label key={i} className="flex items-start gap-3 cursor-pointer">
                <div
                  className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors"
                  onClick={() => toggleQ(i)}
                  style={{
                    background: checkedQuestions.includes(i) ? '#1F2A44' : 'transparent',
                    border: checkedQuestions.includes(i) ? '2px solid #1F2A44' : '2px solid #A8A29E',
                  }}
                >
                  {checkedQuestions.includes(i) && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l2.5 2.5L9 1" stroke="#F7F3EF" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
                <p
                  className="text-sm leading-snug"
                  style={{
                    color: checkedQuestions.includes(i) ? '#A8A29E' : '#1F2A44',
                    textDecoration: checkedQuestions.includes(i) ? 'line-through' : 'none',
                  }}
                >
                  {q}
                </p>
              </label>
            ))}
          </div>
        </div>

        {/* AI note */}
        <div
          className="rounded-2xl px-4 py-3 flex items-center gap-3"
          style={{ background: 'rgba(228,87,46,0.08)', border: '1px solid rgba(228,87,46,0.15)' }}
        >
          <span className="text-lg">✦</span>
          <p className="text-xs leading-relaxed" style={{ color: '#E4572E' }}>
            This summary was composed by Nura from your logged data — not written by a clinician.
          </p>
        </div>

        {/* CTAs */}
        <button
          className="w-full py-4 rounded-2xl text-base font-semibold transition-transform active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #E4572E, #F27A1A)',
            color: '#F7F3EF',
            boxShadow: '0 6px 20px rgba(228,87,46,0.3)',
          }}
        >
          Send to {appointment.doctor} →
        </button>
        <button
          onClick={() => onNavigate('post-visit')}
          className="w-full py-3 rounded-2xl text-sm font-semibold mt-2"
          style={{ background: 'transparent', color: '#4A2C2A', border: '1px solid #EDE6DF' }}
        >
          Mark visit complete · see post-visit breakdown
        </button>

        <div style={{ height: 4 }} />
      </div>

      <BottomNav current="appointment" onNavigate={onNavigate} />
    </div>
  )
}
