export default function PhoneFrame({ children }) {
  return (
    <div
      className="relative flex flex-col overflow-hidden"
      style={{
        width: 375,
        height: 812,
        background: '#1F2A44',
        borderRadius: 44,
        boxShadow: '0 40px 80px rgba(31,42,68,0.45), 0 0 0 1.5px rgba(255,255,255,0.08) inset',
      }}
    >
      {/* Status bar */}
      <div
        className="flex-shrink-0 flex items-center justify-between px-7"
        style={{ height: 50, paddingTop: 14 }}
      >
        <span className="text-cream text-xs font-semibold tracking-wide">9:41</span>
        <div className="flex items-center gap-1.5">
          {/* Signal */}
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <rect x="0" y="6" width="3" height="6" rx="0.5" fill="#F7F3EF" opacity="0.5" />
            <rect x="4.5" y="4" width="3" height="8" rx="0.5" fill="#F7F3EF" opacity="0.7" />
            <rect x="9" y="2" width="3" height="10" rx="0.5" fill="#F7F3EF" opacity="0.9" />
            <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" fill="#F7F3EF" />
          </svg>
          {/* WiFi */}
          <svg width="16" height="12" viewBox="0 0 16 12" fill="#F7F3EF">
            <path d="M8 10.5a1 1 0 100-2 1 1 0 000 2z" />
            <path d="M5.3 8.1a3.8 3.8 0 015.4 0" stroke="#F7F3EF" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            <path d="M2.6 5.5a7.5 7.5 0 0110.8 0" stroke="#F7F3EF" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          </svg>
          {/* Battery */}
          <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
            <rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke="#F7F3EF" strokeOpacity="0.7" />
            <rect x="2" y="2" width="16" height="8" rx="2" fill="#F7F3EF" />
            <path d="M23 4v4a2 2 0 000-4z" fill="#F7F3EF" fillOpacity="0.5" />
          </svg>
        </div>
      </div>

      {/* Screen content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {children}
      </div>

      {/* Home indicator */}
      <div className="flex-shrink-0 flex justify-center pb-3 pt-2">
        <div
          className="rounded-full"
          style={{ width: 120, height: 5, background: 'rgba(247,243,239,0.3)' }}
        />
      </div>
    </div>
  )
}
