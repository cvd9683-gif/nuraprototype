import { Link } from 'react-router-dom'
import { useState } from 'react'
import PhoneFrame from '../components/PhoneFrame'
import NuraOrchid from '../components/NuraOrchid'
import { GrainTexture } from '../components/OrganicShapes'
import Welcome from '../components/screens/Welcome'
import Home from '../components/screens/Home'
import QuickLog from '../components/screens/QuickLog'
import DetailedTracking from '../components/screens/DetailedTracking'
import Insights from '../components/screens/Insights'
import PreAppointment from '../components/screens/PreAppointment'
import Share from '../components/screens/Share'

const noop = () => {}

const COLORS = [
  { name: 'Burnt Coral', hex: '#E4572E', label: 'Primary CTA, accents, notifications' },
  { name: 'Warm Orange', hex: '#F27A1A', label: 'Secondary accents, gradients' },
  { name: 'Golden Yellow', hex: '#F2B705', label: 'Highlights, achievement states' },
  { name: 'Deep Navy', hex: '#1F2A44', label: 'Text, dark surfaces, headers' },
  { name: 'Chocolate Brown', hex: '#4A2C2A', label: 'Decorative shapes, body copy' },
  { name: 'Warm Cream', hex: '#F7F3EF', label: 'Primary background, cards' },
  { name: 'Soft Beige', hex: '#EDE6DF', label: 'Secondary backgrounds, inputs' },
  { name: 'Muted Gray', hex: '#A8A29E', label: 'Labels, placeholders, metadata' },
]

const screens = [
  {
    id: 'welcome',
    title: 'Welcome',
    Screen: Welcome,
    description: "The first thing a user sees — warm, expressive, and immediately non-clinical. A rich gradient, organic petal shapes borrowed from the visual reference, and an animated orchid mascot introduce Nura's personality.",
    features: ['Animated orchid blooms on load', 'Grain texture for risograph depth', 'Editorial serif headline', 'Single clear CTA — low friction entry'],
  },
  {
    id: 'home',
    title: 'Home / Dashboard',
    Screen: Home,
    description: 'Follows the Dashboard 2.0 sketch exactly: orchid header with gradient arch, AI insight card with a direct log nudge, Focus checklist, Reminders in a dark card, and recent log history.',
    features: ['Personalized greeting + cycle phase badge', 'AI-generated nudge from logged patterns', 'Focus action items with checkbox state', 'Dark Reminders card for contrast rhythm', 'Upcoming appointment CTA in golden yellow'],
  },
  {
    id: 'quick-log',
    title: 'Quick Log',
    Screen: QuickLog,
    description: 'Low-friction daily check-in. Emoji mood selector, energy slider, symptom pill toggles, and a free-text notes field. One tap logs everything. A link offers deeper tracking.',
    features: ['5-state emoji mood selector', 'Energy slider with live value', 'Pill-toggle symptom checklist', 'Success animation on log submission', '"Add more detail" to Detailed Tracking'],
  },
  {
    id: 'detailed',
    title: 'Detailed Tracking',
    Screen: DetailedTracking,
    description: 'Four-tab structured logging: Cycle calendar with flow intensity, Symptoms (physical and emotional), Sleep with quality rating, and Mood. For users who want deeper control.',
    features: ['Monthly calendar with flow + symptom markers', 'Flow intensity selector', 'Categorized symptom pills (physical/emotional)', 'Sleep hours slider + quality emoji rating'],
  },
  {
    id: 'insights',
    title: 'Insights & Trends',
    Screen: Insights,
    description: 'A calm, readable summary of patterns. AI insight cards use the brand gradient for impact. A custom SVG energy chart and symptom frequency bars make data feel warm and personal.',
    features: ['AI insight cards with narrative language', 'Custom SVG line chart — no libraries', 'Symptom frequency horizontal bars', 'Cycle stats in dark chocolate card'],
  },
  {
    id: 'appointment',
    title: 'Pre-Appointment Summary',
    Screen: PreAppointment,
    description: "AI-composed summary in plain language to bring to a doctor visit. Three sections: What's been happening, Patterns noticed, and Questions worth asking — with an interactive checklist.",
    features: ['Doctor visit prep header with appointment details', 'AI narrative overview card', 'Pattern bullets with directional arrows', 'Interactive question checklist with strikethrough', 'Disclaimer that summary is AI, not clinical'],
  },
  {
    id: 'share',
    title: 'Share / Export',
    Screen: Share,
    description: "Four export paths (link, PDF, email, patient portal) with immediate feedback. A preview card shows the doctor exactly what they'll receive. Privacy message anchors trust.",
    features: ['Doctor recipient selector', 'Live preview of the shared summary card', '4 share methods with confirmation state', 'Privacy + data control assurance note'],
  },
]

const SCALE = 0.44
const PHONE_W = 375
const PHONE_H = 812 + 62 // includes status bar + home indicator chrome

function ScreenPreview({ Screen }) {
  return (
    <div
      style={{ width: PHONE_W * SCALE, height: PHONE_H * SCALE, flexShrink: 0, overflow: 'hidden', borderRadius: 44 * SCALE }}
    >
      <div
        style={{
          width: PHONE_W,
          height: PHONE_H,
          transform: `scale(${SCALE})`,
          transformOrigin: 'top left',
          pointerEvents: 'none',
        }}
      >
        <PhoneFrame>
          <Screen onNavigate={noop} />
        </PhoneFrame>
      </div>
    </div>
  )
}

function FlowStep({ step, label, sub, last }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col items-center">
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-bold flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #E4572E, #F27A1A)', color: '#F7F3EF' }}
        >
          {step}
        </div>
        {!last && <div className="w-0.5 h-8 mt-1" style={{ background: 'linear-gradient(to bottom, #F27A1A, transparent)' }} />}
      </div>
      <div className={last ? '' : 'pb-8'}>
        <p className="text-sm font-bold" style={{ color: '#1F2A44' }}>{label}</p>
        <p className="text-xs mt-0.5" style={{ color: '#A8A29E' }}>{sub}</p>
      </div>
    </div>
  )
}

export default function Guide() {
  return (
    <div className="min-h-screen" style={{ background: '#F7F3EF' }}>

      {/* ── HERO ── */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(150deg, #E4572E 0%, #F27A1A 55%, #F2B705 100%)' }}>
        <GrainTexture />

        {/* Decorative petals */}
        {[
          { top: '-15%', right: '-12%', w: '38%', rotate: 15, opacity: 0.16, color: '#4A2C2A' },
          { top: '-5%', right: '10%', w: '22%', rotate: -10, opacity: 0.12, color: '#4A2C2A' },
          { bottom: '-20%', left: '-10%', w: '32%', rotate: 20, opacity: 0.14, color: '#4A2C2A' },
          { bottom: '0%', left: '30%', w: '18%', rotate: 0, opacity: 0.1, color: '#F2B705' },
        ].map((p, i) => (
          <svg
            key={i}
            viewBox="0 0 200 340"
            fill="none"
            className="absolute pointer-events-none"
            style={{ top: p.top, right: p.right, bottom: p.bottom, left: p.left, width: p.w, opacity: p.opacity, transform: `rotate(${p.rotate}deg)` }}
          >
            <ellipse cx="100" cy="170" rx="80" ry="158" fill={p.color} />
          </svg>
        ))}

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 lg:py-28">
          <div className="flex items-center gap-4 mb-6">
            <NuraOrchid size={52} animate />
            <span className="font-display text-2xl font-bold tracking-wider" style={{ color: 'rgba(247,243,239,0.9)' }}>nura</span>
          </div>
          <h1 className="font-display leading-none mb-4" style={{ fontSize: 'clamp(48px, 8vw, 96px)', fontWeight: 900, color: '#F7F3EF', lineHeight: 0.95 }}>
            AI-Powered<br />Women's Health<br />Companion
          </h1>
          <p className="max-w-xl mt-6 text-lg leading-relaxed" style={{ color: 'rgba(247,243,239,0.78)' }}>
            Track symptoms, mood, and cycle health. Identify patterns. Prepare for doctor visits. Understand your body in a calm, non-clinical way.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              to="/prototype"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold transition-transform hover:scale-105"
              style={{ background: '#F7F3EF', color: '#E4572E', boxShadow: '0 8px 24px rgba(31,42,68,0.2)' }}
            >
              Try the prototype →
            </Link>
            <a
              href="#screens"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold"
              style={{ background: 'rgba(247,243,239,0.15)', color: '#F7F3EF', border: '1.5px solid rgba(247,243,239,0.3)' }}
            >
              View screens ↓
            </a>
          </div>
        </div>
      </div>

      {/* ── DESIGN SYSTEM ── */}
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="mb-4">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#E4572E' }}>Design System</span>
        </div>
        <h2 className="font-display text-4xl font-bold mb-2" style={{ color: '#1F2A44' }}>Warm. Editorial. Expressive.</h2>
        <p className="max-w-xl text-base leading-relaxed mb-12" style={{ color: '#A8A29E' }}>
          Every color, typeface, and shape choice is intentional — designed to feel more like a trusted companion than a clinical tool.
        </p>

        {/* Color palette */}
        <div className="mb-16">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6" style={{ color: '#4A2C2A' }}>Color palette</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {COLORS.map((c) => (
              <div key={c.hex} className="group">
                <div
                  className="w-full rounded-2xl mb-2 transition-transform group-hover:scale-105"
                  style={{ height: 72, background: c.hex, boxShadow: '0 4px 12px rgba(31,42,68,0.12)' }}
                />
                <p className="text-xs font-bold" style={{ color: '#1F2A44' }}>{c.name}</p>
                <p className="text-[11px] font-mono" style={{ color: '#A8A29E' }}>{c.hex}</p>
                <p className="text-[11px] mt-0.5 leading-tight" style={{ color: '#A8A29E' }}>{c.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div className="mb-16">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6" style={{ color: '#4A2C2A' }}>Typography</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl p-6" style={{ background: '#1F2A44' }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'rgba(247,243,239,0.4)' }}>
                Display — Playfair Display
              </p>
              <p className="font-display font-bold leading-tight mb-3" style={{ fontSize: 38, color: '#F7F3EF' }}>
                Understanding your health
              </p>
              <p className="font-display text-lg" style={{ color: 'rgba(247,243,239,0.6)', fontStyle: 'italic' }}>
                "Your body has a story."
              </p>
            </div>
            <div className="rounded-2xl p-6" style={{ background: '#EDE6DF' }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#A8A29E' }}>
                UI — Inter
              </p>
              <p className="text-2xl font-bold mb-2" style={{ color: '#1F2A44' }}>Day 14 · Ovulatory Phase</p>
              <p className="text-base mb-2" style={{ color: '#4A2C2A' }}>
                Track your cycle, mood, and symptoms with gentle precision.
              </p>
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#A8A29E' }}>Labels · Metadata · Captions</p>
            </div>
          </div>
        </div>

        {/* Visual language */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6" style={{ color: '#4A2C2A' }}>Visual language</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { title: 'Organic shapes', body: 'Large elliptical petals derived from the editorial poster reference. Used as decorative background elements, never as UI chrome.', color: '#E4572E' },
              { title: 'Grain texture', body: 'SVG fractalNoise filter applied with overlay blend mode in decorative sections — a nod to risograph printing without being heavy-handed.', color: '#F27A1A' },
              { title: 'Warm gradients', body: 'Coral → Warm Orange → Golden Yellow used for headers, CTAs, and accent zones. Deep Navy provides contrast anchors throughout.', color: '#F2B705' },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl p-5" style={{ background: '#F7F3EF', border: '1px solid #EDE6DF' }}>
                <div className="w-8 h-8 rounded-xl mb-3" style={{ background: v.color }} />
                <p className="text-sm font-bold mb-1.5" style={{ color: '#1F2A44' }}>{v.title}</p>
                <p className="text-xs leading-relaxed" style={{ color: '#A8A29E' }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── USER FLOW ── */}
      <div style={{ background: '#EDE6DF' }}>
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="mb-4">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#E4572E' }}>User Flow</span>
          </div>
          <h2 className="font-display text-3xl font-bold mb-10" style={{ color: '#1F2A44' }}>
            Log → Track → Understand → Prepare → Share
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-0">
              {[
                { step: '01', label: 'Log', sub: 'Quick daily check-in — mood, energy, symptoms in under 60 seconds.' },
                { step: '02', label: 'Track', sub: 'Detailed structured logging: cycle, symptoms, sleep, mood with calendar.' },
                { step: '03', label: 'Understand', sub: 'Nura surfaces AI-generated patterns and trends from logged data.' },
                { step: '04', label: 'Prepare', sub: 'Auto-composed health summary ready for a doctor visit.' },
                { step: '05', label: 'Share', sub: 'Export or send the summary via link, PDF, email, or patient portal.', last: true },
              ].map((f) => (
                <FlowStep key={f.step} {...f} />
              ))}
            </div>
            <div className="rounded-3xl p-6 relative overflow-hidden" style={{ background: '#1F2A44' }}>
              {/* Decorative blobs */}
              <div className="absolute top-[-30px] right-[-30px] w-32 h-32 rounded-full opacity-10" style={{ background: '#F2B705' }} />
              <div className="absolute bottom-[-20px] left-[-20px] w-24 h-24 rounded-full opacity-8" style={{ background: '#E4572E' }} />
              <div className="relative z-10">
                <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'rgba(247,243,239,0.45)' }}>Design intent</p>
                <div className="space-y-4">
                  {[
                    ['Calm, not clinical', 'No sterile blues or harsh UI chrome. Warm cream backgrounds, editorial type, organic shapes.'],
                    ['Non-judgmental tone', 'Nura speaks in plain language. No medical jargon. No scary warnings.'],
                    ['Progressive disclosure', 'Start with the Quick Log. Go deeper only when the user chooses to.'],
                    ['Data becomes story', 'Raw numbers are translated into readable narratives — not dashboards.'],
                  ].map(([title, body]) => (
                    <div key={title}>
                      <p className="text-sm font-semibold" style={{ color: '#F7F3EF' }}>{title}</p>
                      <p className="text-xs leading-relaxed mt-0.5" style={{ color: 'rgba(247,243,239,0.55)' }}>{body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── SCREENS ── */}
      <div id="screens" className="max-w-5xl mx-auto px-6 py-20">
        <div className="mb-4">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#E4572E' }}>The Screens</span>
        </div>
        <h2 className="font-display text-4xl font-bold mb-16" style={{ color: '#1F2A44' }}>
          Seven screens. One coherent flow.
        </h2>

        <div className="space-y-24">
          {screens.map((s, i) => (
            <div
              key={s.id}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-start`}
            >
              {/* Phone preview */}
              <div className="flex-shrink-0 flex justify-center lg:justify-start">
                <div
                  style={{
                    borderRadius: 44 * SCALE + 6,
                    padding: 4,
                    background: 'linear-gradient(135deg, #E4572E22, #F2B70522)',
                    boxShadow: '0 24px 60px rgba(31,42,68,0.18)',
                  }}
                >
                  <ScreenPreview Screen={s.Screen} />
                </div>
              </div>

              {/* Description */}
              <div className="flex-1 pt-2">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-lg"
                    style={{ background: '#EDE6DF', color: '#E4572E' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-2xl font-bold" style={{ color: '#1F2A44' }}>{s.title}</h3>
                </div>

                <p className="text-base leading-relaxed mb-6" style={{ color: '#4A2C2A' }}>
                  {s.description}
                </p>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#A8A29E' }}>Key features</p>
                  <ul className="space-y-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="mt-1 flex-shrink-0" style={{ color: '#E4572E' }}>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <circle cx="6" cy="6" r="6" fill="#E4572E" fillOpacity="0.15" />
                            <path d="M3.5 6.5l1.8 1.8L9 4" stroke="#E4572E" strokeWidth="1.4" strokeLinecap="round" />
                          </svg>
                        </span>
                        <span className="text-sm" style={{ color: '#1F2A44' }}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/prototype"
                  state={{ screen: s.id }}
                  className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl text-sm font-semibold transition-transform hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #E4572E, #F27A1A)',
                    color: '#F7F3EF',
                    boxShadow: '0 4px 16px rgba(228,87,46,0.28)',
                  }}
                >
                  Interact with this screen →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── FOOTER CTA ── */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(150deg, #1F2A44 0%, #4A2C2A 100%)' }}>
        <GrainTexture />
        {[
          { top: '-20%', right: '-8%', w: '30%', rotate: 10, opacity: 0.12, color: '#F2B705' },
          { bottom: '-15%', left: '-5%', w: '25%', rotate: -15, opacity: 0.1, color: '#E4572E' },
        ].map((p, i) => (
          <svg key={i} viewBox="0 0 200 340" fill="none" className="absolute pointer-events-none"
            style={{ top: p.top, right: p.right, bottom: p.bottom, left: p.left, width: p.w, opacity: p.opacity, transform: `rotate(${p.rotate}deg)` }}>
            <ellipse cx="100" cy="170" rx="80" ry="158" fill={p.color} />
          </svg>
        ))}

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
          <NuraOrchid size={56} animate className="mx-auto mb-6" />
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4" style={{ color: '#F7F3EF' }}>
            Ready to explore?
          </h2>
          <p className="text-base mb-8 max-w-sm mx-auto" style={{ color: 'rgba(247,243,239,0.65)' }}>
            The full prototype is interactive. Click through all seven screens and feel the flow.
          </p>
          <Link
            to="/prototype"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-bold transition-transform hover:scale-105"
            style={{ background: '#F7F3EF', color: '#E4572E', boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}
          >
            Open prototype →
          </Link>
          <p className="text-xs mt-6" style={{ color: 'rgba(247,243,239,0.3)' }}>
            Nura · Product Design Case Study · Built with React + Tailwind
          </p>
        </div>
      </div>
    </div>
  )
}
