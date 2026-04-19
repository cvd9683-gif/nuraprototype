import { useState } from 'react'
import { Link } from 'react-router-dom'
import PhoneFrame from '../components/PhoneFrame'
import Welcome from '../components/screens/Welcome'
import Home from '../components/screens/Home'
import QuickLog from '../components/screens/QuickLog'
import DetailedTracking from '../components/screens/DetailedTracking'
import Insights from '../components/screens/Insights'
import PreAppointment from '../components/screens/PreAppointment'
import Share from '../components/screens/Share'

const SCREENS = {
  welcome: Welcome,
  home: Home,
  'quick-log': QuickLog,
  detailed: DetailedTracking,
  insights: Insights,
  appointment: PreAppointment,
  share: Share,
}

const SCREEN_LABELS = {
  welcome: 'Welcome',
  home: 'Home',
  'quick-log': 'Quick Log',
  detailed: 'Detailed Tracking',
  insights: 'Insights',
  appointment: 'Pre-Appointment',
  share: 'Share',
}

export default function Prototype() {
  const [currentScreen, setCurrentScreen] = useState('welcome')
  const Screen = SCREENS[currentScreen]

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center py-10 px-4"
      style={{ background: 'linear-gradient(135deg, #1F2A44 0%, #4A2C2A 100%)' }}
    >
      {/* Top nav */}
      <div className="flex items-center justify-between w-full max-w-sm mb-6">
        <Link
          to="/guide"
          className="text-xs font-medium px-3 py-1.5 rounded-lg transition-opacity hover:opacity-80"
          style={{ color: 'rgba(247,243,239,0.6)', background: 'rgba(247,243,239,0.08)' }}
        >
          ← Guide
        </Link>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#E4572E' }} />
          <span className="text-xs font-semibold tracking-wide" style={{ color: 'rgba(247,243,239,0.5)' }}>
            NURA PROTOTYPE
          </span>
        </div>
        <span className="text-xs" style={{ color: 'rgba(247,243,239,0.4)' }}>
          {SCREEN_LABELS[currentScreen]}
        </span>
      </div>

      {/* Phone */}
      <PhoneFrame>
        <Screen key={currentScreen} onNavigate={setCurrentScreen} currentScreen={currentScreen} />
      </PhoneFrame>

      {/* Screen dots / breadcrumb */}
      <div className="flex items-center gap-2 mt-6">
        {Object.keys(SCREENS).map((s) => (
          <button
            key={s}
            onClick={() => setCurrentScreen(s)}
            title={SCREEN_LABELS[s]}
            className="transition-all"
            style={{
              width: currentScreen === s ? 20 : 6,
              height: 6,
              borderRadius: 3,
              background: currentScreen === s ? '#E4572E' : 'rgba(247,243,239,0.25)',
            }}
          />
        ))}
      </div>
      <p className="text-xs mt-2" style={{ color: 'rgba(247,243,239,0.3)' }}>
        Tap dots to jump to any screen
      </p>
    </div>
  )
}
