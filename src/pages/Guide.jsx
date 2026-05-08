import { Link } from 'react-router-dom'
import { useState } from 'react'
import NuraOrchid from '../components/NuraOrchid'
import { GrainTexture } from '../components/OrganicShapes'
import PresentationFrame from '../components/PresentationFrame'
import Welcome from '../components/screens/Welcome'
import Home from '../components/screens/Home'
import QuickLog from '../components/screens/QuickLog'
import DetailedTracking from '../components/screens/DetailedTracking'
import SymptomHistory from '../components/screens/SymptomHistory'
import Insights from '../components/screens/Insights'
import Chat from '../components/screens/Chat'
import PreAppointment from '../components/screens/PreAppointment'
import PostVisit from '../components/screens/PostVisit'

const PROTO_SCREENS = {
  welcome: Welcome,
  home: Home,
  'quick-log': QuickLog,
  detailed: DetailedTracking,
  'symptom-history': SymptomHistory,
  insights: Insights,
  chat: Chat,
  appointment: PreAppointment,
  'post-visit': PostVisit,
}

const PROTO_LABELS = {
  welcome:           'Welcome',
  home:              'Home',
  'quick-log':       'Quick Log',
  detailed:          'Tracking',
  'symptom-history': 'History',
  insights:          'Insights',
  chat:              'Chat',
  appointment:       'Pre-Visit',
  'post-visit':      'Post-Visit',
}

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
    image: 'welcome',
    description: "The first thing a user sees — warm, expressive, and immediately non-clinical. A rich gradient, organic petal shapes, and an animated orchid mascot introduce Nura's personality.",
  },
  {
    id: 'home',
    title: 'Home / Dashboard',
    image: 'home',
    description: 'Orchid header with gradient arch, AI insight card with a direct log nudge, Focus checklist, Reminders in a dark card, and recent log history.',
  },
  {
    id: 'quick-log',
    title: 'Quick Log',
    image: 'quick-log',
    description: 'Low-friction daily check-in: emoji mood selector, energy slider, symptom pill toggles, and a free-text notes field. One tap logs everything.',
  },
  {
    id: 'detailed',
    title: 'Detailed Tracking',
    image: 'detailed',
    description: 'Four-tab structured logging: Cycle calendar with flow intensity, Symptoms (physical and emotional), Sleep with quality rating, and Mood.',
  },
  {
    id: 'insights',
    title: 'Insights & Trends',
    image: 'insights',
    description: 'A calm, readable summary of patterns. AI insight cards, a custom SVG energy chart, and symptom frequency bars make data feel warm and personal.',
  },
  {
    id: 'appointment',
    title: 'Pre-Appointment Summary',
    image: 'appointment',
    description: "AI-composed summary in plain language to bring to a doctor visit. What's been happening, patterns noticed, and questions worth asking.",
  },
  {
    id: 'share',
    title: 'Share / Export',
    image: 'share',
    description: "Four export paths (link, PDF, email, patient portal) with immediate feedback. A preview card shows the doctor exactly what they'll receive.",
  },
]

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
  const [currentScreen, setCurrentScreen] = useState('welcome')
  const ActiveScreen = PROTO_SCREENS[currentScreen]

  return (
    <div className="min-h-screen" style={{ background: '#F7F3EF' }}>

      {/* ── HERO (text + CTA only) ── */}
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

        <div className="relative z-10 max-w-3xl mx-auto px-6 py-20 lg:py-28 text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <NuraOrchid size={44} animate />
            <span className="font-display text-xl font-bold tracking-wider" style={{ color: 'rgba(247,243,239,0.9)' }}>nura</span>
          </div>
          <h1
            className="font-display mb-6"
            style={{ fontSize: 'clamp(44px, 6.5vw, 92px)', fontWeight: 900, color: '#F7F3EF', lineHeight: 0.95, letterSpacing: '-0.025em' }}
          >
            AI-Powered Women's<br />Health Companion
          </h1>
          <p
            className="mx-auto text-base md:text-lg leading-relaxed mb-10 max-w-xl"
            style={{ color: 'rgba(247,243,239,0.82)' }}
          >
            Track symptoms, surface patterns, and prepare for doctor visits — in a calm, non-clinical companion app.
          </p>
          <a href="#prototype" className="mp-cta">
            Try the Prototype →
          </a>
        </div>
      </div>

      {/* ── CLICKABLE PROTOTYPE ── */}
      <section id="prototype" style={{ background: '#EDE6DF' }}>
        <div className="max-w-5xl mx-auto px-6 py-20 lg:py-24">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#E4572E' }}>
              Clickable Prototype
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-3" style={{ color: '#1F2A44' }}>
              Try every screen.
            </h2>
            <p className="text-base mx-auto" style={{ color: '#A8A29E', maxWidth: 440 }}>
              Tap through the live prototype — buttons, transitions, and navigation all work.
            </p>
          </div>

          <div className="flex flex-col items-center gap-8">
            <PresentationFrame label={PROTO_LABELS[currentScreen]}>
              <ActiveScreen
                key={currentScreen}
                onNavigate={setCurrentScreen}
                currentScreen={currentScreen}
              />
            </PresentationFrame>

            <div className="flex flex-wrap gap-2 justify-center" style={{ maxWidth: 560 }}>
              {Object.keys(PROTO_SCREENS).map((key) => {
                const active = currentScreen === key
                return (
                  <button
                    key={key}
                    onClick={() => setCurrentScreen(key)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
                    style={{
                      background: active ? '#E4572E' : 'rgba(31,42,68,0.06)',
                      color: active ? '#F7F3EF' : '#1F2A44',
                    }}
                  >
                    {PROTO_LABELS[key]}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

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
      <div id="screens" className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-4">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#E4572E' }}>The Screens</span>
        </div>
        <h2 className="font-display text-4xl font-bold mb-12" style={{ color: '#1F2A44' }}>
          Seven screens. One coherent flow.
        </h2>

        <div className="wireframe-grid">
          {screens.map((s) => (
            <img
              key={s.id}
              src={`${import.meta.env.BASE_URL}assets/screens/${s.image}.png`}
              alt={`${s.title} wireframe`}
            />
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
