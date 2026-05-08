// Flat frame — no device chrome, no status bar, no home indicator.
// Each screen renders as a clean rounded card with fixed viewport proportions.
export default function PresentationFrame({ children, label }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div
        style={{
          width: 380,
          height: 760,
          background: '#F7F3EF',
          borderRadius: 24,
          border: '1px solid #EDE6DF',
          boxShadow: '0 18px 40px rgba(31,42,68,0.18), 0 6px 12px rgba(31,42,68,0.08)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {children}
      </div>
      {label && (
        <span
          style={{
            fontFamily: 'Fraunces, Georgia, serif',
            fontWeight: 600,
            fontSize: 13,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'rgba(247,243,239,0.75)',
          }}
        >
          {label}
        </span>
      )}
    </div>
  )
}
