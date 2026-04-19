// Stylized orchid SVG — Nura's brand mascot
export default function NuraOrchid({ size = 56, className = '', animate = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${animate ? 'orchid-bloom' : ''} ${className}`}
    >
      {/* Center circle */}
      <circle cx="50" cy="50" r="10" fill="#F2B705" />
      {/* Top petal */}
      <ellipse cx="50" cy="28" rx="10" ry="18" fill="#E4572E" opacity="0.9" />
      {/* Bottom petal */}
      <ellipse cx="50" cy="72" rx="10" ry="18" fill="#E4572E" opacity="0.9" />
      {/* Left petal */}
      <ellipse cx="28" cy="50" rx="18" ry="10" fill="#F27A1A" opacity="0.85" />
      {/* Right petal */}
      <ellipse cx="72" cy="50" rx="18" ry="10" fill="#F27A1A" opacity="0.85" />
      {/* Top-left petal */}
      <ellipse cx="31" cy="31" rx="11" ry="16" transform="rotate(-45 31 31)" fill="#4A2C2A" opacity="0.7" />
      {/* Top-right petal */}
      <ellipse cx="69" cy="31" rx="11" ry="16" transform="rotate(45 69 31)" fill="#4A2C2A" opacity="0.7" />
      {/* Bottom-left petal */}
      <ellipse cx="31" cy="69" rx="11" ry="16" transform="rotate(45 31 69)" fill="#4A2C2A" opacity="0.7" />
      {/* Bottom-right petal */}
      <ellipse cx="69" cy="69" rx="11" ry="16" transform="rotate(-45 69 69)" fill="#4A2C2A" opacity="0.7" />
      {/* Center dot */}
      <circle cx="50" cy="50" r="5" fill="#1F2A44" />
      <circle cx="50" cy="50" r="2.5" fill="#F2B705" />
    </svg>
  )
}
