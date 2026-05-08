import BottomNav, { SectionTabs } from '../BottomNav'
import { postVisit } from '../../data/mockData'

const DOCTOR_TABS = [
  { id: 'appointment', label: 'Next Visit' },
  { id: 'post-visit', label: 'Past Visit' },
]

export default function PostVisit({ onNavigate }) {
  return (
    <div className="h-full flex flex-col bg-cream screen-enter">
      {/* Header */}
      <div className="flex-shrink-0 px-5 pt-5 pb-4" style={{ borderBottom: '1px solid #EDE6DF' }}>
        <button onClick={() => onNavigate('home')} className="text-xs font-medium" style={{ color: '#A8A29E' }}>
          ← Dashboard
        </button>
        <h2 className="font-display text-2xl font-bold mt-2" style={{ color: '#1F2A44' }}>
          Post-visit breakdown
        </h2>
        <p className="text-xs mt-1" style={{ color: '#A8A29E' }}>
          {postVisit.doctor} · {postVisit.specialty} · {postVisit.date}
        </p>
      </div>

      <SectionTabs tabs={DOCTOR_TABS} current="post-visit" onNavigate={onNavigate} />

      <div className="flex-1 overflow-y-auto phone-scroll px-4 py-4 space-y-4">
        {/* Raw notes card */}
        <div className="rounded-2xl p-4" style={{ background: '#1F2A44' }}>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: '#F2B705' }}>
            Doctor's notes — as written
          </p>
          <p className="text-sm leading-relaxed font-mono" style={{ color: 'rgba(247,243,239,0.85)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>
            {postVisit.rawNotes}
          </p>
        </div>

        {/* Plain terms */}
        <div className="rounded-2xl p-4" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#4A2C2A' }}>
              In plain terms
            </p>
            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#E4572E' }}>
              Nura translated
            </span>
          </div>
          <div className="space-y-3">
            {postVisit.plainTerms.map((t) => (
              <div key={t.term}>
                <p className="text-xs font-bold" style={{ color: '#1F2A44' }}>{t.term}</p>
                <p className="text-xs leading-relaxed mt-0.5" style={{ color: '#6b5e50' }}>{t.plain}</p>
              </div>
            ))}
          </div>
          <p className="text-[10px] mt-3" style={{ color: '#A8A29E' }}>
            Translations are informational — ask your provider if anything is unclear.
          </p>
        </div>

        {/* Follow-ups */}
        <div className="rounded-2xl p-4" style={{ background: '#EDE6DF' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4A2C2A' }}>
            Follow-ups
          </p>
          <div className="space-y-2">
            {postVisit.followUps.map((f) => (
              <label key={f.id} className="flex items-start gap-3 cursor-pointer">
                <div
                  className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: f.done ? '#E4572E' : 'transparent',
                    border: f.done ? '2px solid #E4572E' : '2px solid #A8A29E',
                  }}
                >
                  {f.done && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l2.5 2.5L9 1" stroke="#F7F3EF" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
                <span
                  className="text-sm leading-snug"
                  style={{
                    color: f.done ? '#A8A29E' : '#1F2A44',
                    textDecoration: f.done ? 'line-through' : 'none',
                  }}
                >
                  {f.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Ask Nura CTA */}
        <button
          onClick={() => onNavigate('chat')}
          className="w-full py-3 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2"
          style={{ background: '#F7F3EF', color: '#E4572E', border: '1.5px solid #E4572E' }}
        >
          Ask Nura about any of this →
        </button>

        <div style={{ height: 8 }} />
      </div>

      <BottomNav current="post-visit" onNavigate={onNavigate} />
    </div>
  )
}
