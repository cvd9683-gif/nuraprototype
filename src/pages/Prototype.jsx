import { useState } from 'react'
import { Link } from 'react-router-dom'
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

const SCREENS = {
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

const SCREEN_META = {
  welcome:           { label: 'Entry',                 group: 'entry'     },
  home:              { label: 'Dashboard',             group: 'dashboard' },
  'quick-log':       { label: 'Quick Log',             group: 'track'     },
  detailed:          { label: 'Full Tracking',         group: 'track'     },
  'symptom-history': { label: 'Symptom History',       group: 'track'     },
  insights:          { label: 'AI Insight',            group: 'insights'  },
  chat:              { label: 'Chat with Nura',        group: 'insights'  },
  appointment:       { label: 'Pre-Doctor Summary',    group: 'doctor'    },
  'post-visit':      { label: 'Post-Visit Breakdown',  group: 'doctor'    },
}

const GROUP_ORDER = ['entry', 'dashboard', 'track', 'insights', 'doctor']
const GROUP_LABELS = {
  entry:     'Entry',
  dashboard: 'Dashboard',
  track:     'Track',
  insights:  'Insights',
  doctor:    'Doctor',
}

const FLOWS = [
  { id: 'A', name: 'Logging → Insight', steps: ['home', 'quick-log', 'insights'] },
  { id: 'B', name: 'Insight → Doctor',  steps: ['home', 'insights', 'appointment'] },
]

function getQueryParam(name) {
  if (typeof window === 'undefined') return null
  return new URLSearchParams(window.location.search).get(name)
}

export default function Prototype() {
  const initialScreen = SCREENS[getQueryParam('screen')] ? getQueryParam('screen') : 'welcome'
  const bare = getQueryParam('bare') === '1'
  const [currentScreen, setCurrentScreen] = useState(initialScreen)
  const Screen = SCREENS[currentScreen]
  const meta = SCREEN_META[currentScreen]

  // Bare mode — used for screenshotting a single flat screen
  if (bare) {
    return (
      <>
        <style>{`html, body, #root { margin: 0; padding: 0; background: transparent; height: 100%; }`}</style>
        <div
          style={{
            width: '100vw', height: '100vh',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'transparent',
          }}
        >
          <PresentationFrame>
            <Screen key={currentScreen} onNavigate={setCurrentScreen} currentScreen={currentScreen} />
          </PresentationFrame>
        </div>
      </>
    )
  }

  // Grouped screen index for the bottom navigator
  const grouped = GROUP_ORDER.map((g) => ({
    group: g,
    label: GROUP_LABELS[g],
    screens: Object.keys(SCREENS).filter((s) => SCREEN_META[s].group === g),
  }))

  return (
    <div
      className="min-h-screen flex flex-col items-center py-8 px-4"
      style={{ background: 'linear-gradient(135deg, #1F2A44 0%, #4A2C2A 100%)' }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between w-full max-w-5xl mb-6">
        <Link
          to="/guide"
          className="text-xs font-medium px-3 py-1.5 rounded-lg transition-opacity hover:opacity-80"
          style={{ color: 'rgba(247,243,239,0.7)', background: 'rgba(247,243,239,0.1)' }}
        >
          ← Guide
        </Link>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#E4572E' }} />
          <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'rgba(247,243,239,0.6)' }}>
            Nura Prototype
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] uppercase tracking-widest" style={{ color: 'rgba(247,243,239,0.4)' }}>
            Now viewing
          </span>
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-md"
            style={{ background: 'rgba(228,87,46,0.22)', color: '#F7F3EF' }}
          >
            {meta?.label}
          </span>
        </div>
      </div>

      {/* Flat screen */}
      <PresentationFrame label={meta?.label}>
        <Screen key={currentScreen} onNavigate={setCurrentScreen} currentScreen={currentScreen} />
      </PresentationFrame>

      {/* Flow quick-run strip */}
      <div className="mt-8 w-full max-w-3xl">
        <p className="text-[10px] uppercase tracking-widest text-center mb-3" style={{ color: 'rgba(247,243,239,0.45)' }}>
          Run a flow
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {FLOWS.map((f) => (
            <div key={f.id} className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#E4572E' }}>
                {f.id}
              </span>
              <span className="text-xs font-medium" style={{ color: 'rgba(247,243,239,0.7)' }}>{f.name}:</span>
              {f.steps.map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentScreen(s)}
                    className="text-[11px] px-2.5 py-1 rounded transition-all"
                    style={{
                      background: currentScreen === s ? '#E4572E' : 'rgba(247,243,239,0.1)',
                      color: currentScreen === s ? '#F7F3EF' : 'rgba(247,243,239,0.8)',
                    }}
                  >
                    {SCREEN_META[s].label}
                  </button>
                  {i < f.steps.length - 1 && (
                    <span style={{ color: 'rgba(247,243,239,0.3)' }}>→</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Full screen index (grouped) */}
      <div className="mt-10 w-full max-w-4xl">
        <p className="text-[10px] uppercase tracking-widest text-center mb-4" style={{ color: 'rgba(247,243,239,0.45)' }}>
          All screens — jump to any
        </p>
        <div className="grid grid-cols-5 gap-4">
          {grouped.map(({ group, label, screens }) => (
            <div key={group} className="flex flex-col gap-1.5">
              <p className="text-[10px] font-bold uppercase tracking-widest pb-1.5" style={{ color: '#F2B705', borderBottom: '1px solid rgba(247,243,239,0.1)' }}>
                {label}
              </p>
              {screens.map((s) => {
                const active = currentScreen === s
                return (
                  <button
                    key={s}
                    onClick={() => setCurrentScreen(s)}
                    className="text-left text-[11px] px-2 py-1.5 rounded transition-all"
                    style={{
                      background: active ? 'rgba(228,87,46,0.22)' : 'transparent',
                      color: active ? '#F7F3EF' : 'rgba(247,243,239,0.6)',
                      fontWeight: active ? 600 : 400,
                    }}
                  >
                    {SCREEN_META[s].label}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
