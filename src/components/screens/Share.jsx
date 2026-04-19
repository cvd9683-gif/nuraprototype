import { useState } from 'react'
import { appointment } from '../../data/mockData'

const shareOptions = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <rect x="9" y="9" width="13" height="13" rx="2" />
        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
      </svg>
    ),
    label: 'Copy link',
    sublabel: 'Expires in 7 days',
    action: 'copy',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    label: 'Download PDF',
    sublabel: 'Doctor-ready format',
    action: 'pdf',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: 'Send via email',
    sublabel: 'To your doctor directly',
    action: 'email',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    label: 'Send to patient portal',
    sublabel: 'MyChart or Epic',
    action: 'portal',
  },
]

export default function Share({ onNavigate }) {
  const [copied, setCopied] = useState(null)

  const handleShare = (action) => {
    setCopied(action)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="h-full flex flex-col bg-cream screen-enter">
      {/* Header */}
      <div className="flex-shrink-0 px-5 pt-4 pb-4" style={{ borderBottom: '1px solid #EDE6DF' }}>
        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate('appointment')} className="p-1.5 rounded-xl" style={{ background: '#EDE6DF' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1F2A44" strokeWidth="2.2" strokeLinecap="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div>
            <h2 className="font-display text-lg font-bold" style={{ color: '#1F2A44' }}>Share summary</h2>
            <p className="text-xs" style={{ color: '#A8A29E' }}>With {appointment.doctor}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto phone-scroll px-4 py-4 space-y-4">

        {/* Recipient selector */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#4A2C2A' }}>Share with</p>
          <button
            className="w-full flex items-center justify-between px-4 py-3 rounded-2xl"
            style={{ background: '#EDE6DF', border: '1.5px solid #D9D1C9' }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: '#E4572E' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F7F3EF" strokeWidth="2" strokeLinecap="round">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold" style={{ color: '#1F2A44' }}>{appointment.doctor}</p>
                <p className="text-xs" style={{ color: '#A8A29E' }}>OB/GYN · {appointment.date}</p>
              </div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>

        {/* Summary preview */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#4A2C2A' }}>Preview</p>
          <div
            className="rounded-2xl p-4 relative overflow-hidden"
            style={{ background: '#1F2A44' }}
          >
            {/* Decorative blob */}
            <div className="absolute top-[-20px] right-[-20px] w-24 h-24 rounded-full opacity-10" style={{ background: '#F2B705' }} />

            <div className="relative z-10">
              {/* Header row */}
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: '#E4572E' }}>
                  <span className="text-[10px] font-bold" style={{ color: '#F7F3EF' }}>N</span>
                </div>
                <div>
                  <p className="text-xs font-bold" style={{ color: '#F7F3EF' }}>Nura Health Summary</p>
                  <p className="text-[10px]" style={{ color: 'rgba(247,243,239,0.5)' }}>Sofia M. · April 2026</p>
                </div>
              </div>

              <div className="w-full h-px mb-3" style={{ background: 'rgba(247,243,239,0.1)' }} />

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                {[
                  { label: 'Days logged', value: '24/30' },
                  { label: 'Avg energy', value: '6.2/10' },
                  { label: 'Avg sleep', value: '7.1h' },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center">
                    <p className="text-sm font-bold" style={{ color: '#F7F3EF' }}>{value}</p>
                    <p className="text-[9px] mt-0.5" style={{ color: 'rgba(247,243,239,0.45)' }}>{label}</p>
                  </div>
                ))}
              </div>

              <div className="w-full h-px mb-3" style={{ background: 'rgba(247,243,239,0.1)' }} />

              <p className="text-xs font-semibold mb-1.5" style={{ color: 'rgba(247,243,239,0.6)' }}>Top symptoms</p>
              <div className="flex flex-wrap gap-1.5">
                {['Cramps', 'Fatigue', 'Headache', 'Bloating'].map((s) => (
                  <span
                    key={s}
                    className="text-[10px] px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(247,243,239,0.1)', color: 'rgba(247,243,239,0.75)' }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Share options */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#4A2C2A' }}>Share via</p>
          <div className="space-y-2">
            {shareOptions.map((opt) => (
              <button
                key={opt.action}
                onClick={() => handleShare(opt.action)}
                className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-left transition-transform active:scale-95"
                style={{
                  background: copied === opt.action ? '#E4572E' : '#F7F3EF',
                  border: '1px solid #EDE6DF',
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: copied === opt.action ? 'rgba(247,243,239,0.2)' : '#EDE6DF',
                    color: copied === opt.action ? '#F7F3EF' : '#E4572E',
                  }}
                >
                  {copied === opt.action ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  ) : opt.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: copied === opt.action ? '#F7F3EF' : '#1F2A44' }}>
                    {copied === opt.action ? 'Done!' : opt.label}
                  </p>
                  <p className="text-xs" style={{ color: copied === opt.action ? 'rgba(247,243,239,0.7)' : '#A8A29E' }}>
                    {opt.sublabel}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Privacy note */}
        <div
          className="rounded-2xl px-4 py-3 flex items-start gap-3"
          style={{ background: '#EDE6DF' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4A2C2A" strokeWidth="2" strokeLinecap="round" className="flex-shrink-0 mt-0.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <p className="text-xs leading-relaxed" style={{ color: '#4A2C2A' }}>
            <strong>Your data is private.</strong> Only you control what you share and with whom. Shared summaries do not include raw logs.
          </p>
        </div>

        <div style={{ height: 8 }} />
      </div>
    </div>
  )
}
