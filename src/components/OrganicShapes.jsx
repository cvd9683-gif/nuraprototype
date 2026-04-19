// Decorative organic petal/blob shapes — inspired by the visual reference
export function Petal({ className = '', color = '#E4572E', opacity = 0.15, rotate = 0 }) {
  return (
    <svg
      viewBox="0 0 200 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <ellipse cx="100" cy="170" rx="78" ry="155" fill={color} opacity={opacity} />
    </svg>
  )
}

export function BlobA({ className = '', color = '#4A2C2A', opacity = 0.13 }) {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M47.9,-68.9C61.1,-62.7,70.7,-48.5,76.3,-32.9C81.8,-17.4,83.3,0.5,78.4,15.9C73.5,31.3,62.2,44.2,49.1,53.1C36,62,21,66.8,4.4,72.3C-12.2,77.7,-30.5,83.8,-44.8,78.4C-59.1,73.1,-69.5,56.3,-74.5,38.8C-79.5,21.3,-79.2,3.2,-73.7,-12.2C-68.2,-27.5,-57.5,-40,-44.8,-46.5C-32.1,-53.1,-17.5,-53.8,-0.7,-52.8C16.1,-51.8,34.8,-75.1,47.9,-68.9Z"
        fill={color}
        opacity={opacity}
        transform="translate(100 100)"
      />
    </svg>
  )
}

export function BlobB({ className = '', color = '#F2B705', opacity = 0.18 }) {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M38.9,-65.8C49.5,-60.5,56.7,-49.3,62.5,-37.2C68.3,-25.1,72.7,-12.6,72.4,-0.2C72.1,12.2,67.1,24.4,60.4,35.5C53.7,46.6,45.3,56.6,34.5,62.6C23.8,68.6,10.7,70.7,-2.7,74.8C-16.1,78.9,-30.7,85.1,-42.1,80.1C-53.4,75.1,-61.6,58.8,-66.8,42.8C-72.1,26.7,-74.4,11.2,-74,-4.3C-73.6,-19.8,-70.5,-35.3,-62.2,-46.4C-53.9,-57.5,-40.4,-64.2,-27.3,-68.3C-14.1,-72.4,-1.4,-73.9,10.9,-70.4C23.2,-66.9,28.2,-71.1,38.9,-65.8Z"
        fill={color}
        opacity={opacity}
        transform="translate(100 100)"
      />
    </svg>
  )
}

export function GrainTexture() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      style={{ mixBlendMode: 'overlay', opacity: 0.22 }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id="grain-filter">
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain-filter)" />
    </svg>
  )
}
