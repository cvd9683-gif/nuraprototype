import NuraOrchid from '../NuraOrchid'
import { GrainTexture } from '../OrganicShapes'

export default function Welcome({ onNavigate }) {
  return (
    <div className="relative h-full flex flex-col overflow-hidden screen-enter">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(150deg, #E4572E 0%, #F27A1A 50%, #F2B705 100%)' }}
      />

      {/* Grain texture */}
      <GrainTexture />

      {/* Decorative large petals — like the film festival poster */}
      <svg
        className="absolute pointer-events-none"
        style={{ top: '-12%', right: '-22%', width: '75%', opacity: 0.18 }}
        viewBox="0 0 200 340" fill="none"
      >
        <ellipse cx="100" cy="170" rx="80" ry="158" fill="#4A2C2A" />
      </svg>
      <svg
        className="absolute pointer-events-none"
        style={{ top: '-8%', right: '-5%', width: '55%', opacity: 0.13 }}
        viewBox="0 0 200 340" fill="none"
        transform="rotate(30)"
      >
        <ellipse cx="100" cy="170" rx="80" ry="158" fill="#4A2C2A" transform="rotate(30 100 170)" />
      </svg>
      <svg
        className="absolute pointer-events-none"
        style={{ bottom: '-10%', left: '-20%', width: '65%', opacity: 0.14 }}
        viewBox="0 0 200 340" fill="none"
      >
        <ellipse cx="100" cy="170" rx="80" ry="158" fill="#4A2C2A" transform="rotate(-20 100 170)" />
      </svg>
      <svg
        className="absolute pointer-events-none"
        style={{ bottom: '5%', left: '10%', width: '40%', opacity: 0.12 }}
        viewBox="0 0 200 200" fill="none"
      >
        <circle cx="100" cy="100" r="90" fill="#F2B705" />
      </svg>

      {/* Content */}
      <div className="relative z-20 flex flex-col justify-between h-full px-7 py-2">
        {/* Top: wordmark + orchid */}
        <div className="mt-8 flex flex-col items-start">
          <div className="flex items-center gap-3 mb-6">
            <NuraOrchid size={48} animate />
            <span
              className="font-display text-xl font-bold tracking-wider"
              style={{ color: 'rgba(247,243,239,0.95)' }}
            >
              nura
            </span>
          </div>
          <h1
            className="font-display leading-tight"
            style={{ fontSize: 44, fontWeight: 900, color: '#F7F3EF', lineHeight: 1.1 }}
          >
            Your body<br />has a story.
          </h1>
          <p className="mt-3 text-lg" style={{ color: 'rgba(247,243,239,0.82)', lineHeight: 1.5 }}>
            Let's understand it<br />together.
          </p>
        </div>

        {/* Bottom: description + CTA */}
        <div className="mb-6">
          <p className="text-sm leading-relaxed mb-7" style={{ color: 'rgba(247,243,239,0.72)' }}>
            Track your cycle, mood, and symptoms.<br />
            Find patterns. Prepare for your doctor.<br />
            Finally feel understood.
          </p>

          <button
            onClick={() => onNavigate('home')}
            className="w-full font-semibold py-4 rounded-2xl text-lg transition-transform active:scale-95"
            style={{
              background: '#F7F3EF',
              color: '#E4572E',
              boxShadow: '0 4px 20px rgba(31,42,68,0.2)',
            }}
          >
            Begin your journey →
          </button>

          <p className="text-center mt-4 text-sm" style={{ color: 'rgba(247,243,239,0.6)' }}>
            Already have an account?{' '}
            <span className="underline underline-offset-2 cursor-pointer">Sign in</span>
          </p>
        </div>
      </div>
    </div>
  )
}
