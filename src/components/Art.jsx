import { useId } from 'react'

/* Illustrated stand-ins for photography. Swap for real photos when the client supplies them. */

export function Truck({ className = '', body = '#FF5B2E', label = 'LIRIO' }) {
  return (
    <svg className={className} viewBox="0 0 360 120" role="img" aria-label="Freight truck">
      <rect x="6" y="14" width="228" height="76" rx="6" fill="#F4F5F7" />
      <rect x="6" y="14" width="228" height="10" rx="5" fill="#D9DCE1" />
      <path d="M244 38h54a10 10 0 0 1 8 4l22 28a10 10 0 0 1 2 6v14H244Z" fill={body} />
      <path d="M262 46h30l16 20h-46Z" fill="#CFE3F2" />
      <rect x="6" y="90" width="354" height="8" rx="3" fill="#1C1C1C" />
      <text x="118" y="64" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="30" letterSpacing="3" fill="#121212">{label}</text>
      <rect x="150" y="70" width="66" height="4" rx="2" fill={body} />
      {[56, 90, 270, 326].map((x) => (
        <g key={x}>
          <circle cx={x} cy="98" r="14" fill="#121212" />
          <circle cx={x} cy="98" r="6" fill="#8A8F98" />
        </g>
      ))}
    </svg>
  )
}

export function Scene({ variant = 'sunset', className = '', truck = true }) {
  const id = useId().replace(/:/g, '')
  const palettes = {
    sunset: ['#F6B58A', '#F08A5D', '#7A5A4A', '#4F5A3A', '#2F3B2B'],
    field: ['#F2D9A6', '#E2B565', '#A58A4F', '#6F7F3F', '#4A5A2D'],
    dusk: ['#F7C9A0', '#F29A6B', '#8C6A55', '#46503A', '#262E22'],
  }
  const [sky1, sky2, hill1, hill2, hill3] = palettes[variant] || palettes.sunset
  return (
    <svg className={className} viewBox="0 0 800 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky1} />
          <stop offset="1" stopColor={sky2} />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A3A3E" />
          <stop offset="1" stopColor="#1B1B1E" />
        </linearGradient>
      </defs>
      <rect width="800" height="460" fill={`url(#${id}s)`} />
      <circle cx="590" cy="150" r="62" fill="#FFE6B8" opacity=".85" />
      <path d="M0 250 Q120 190 260 235 T520 215 T800 240 V460 H0Z" fill={hill1} opacity=".8" />
      <path d="M0 285 Q160 230 330 275 T620 262 T800 280 V460 H0Z" fill={hill2} />
      <path d="M0 330 Q200 290 400 325 T800 318 V460 H0Z" fill={hill3} />
      <path d="M-20 460 L330 318 L480 318 L840 460Z" fill={`url(#${id}r)`} />
      <path d="M405 322 L408 460" stroke="#F7F2E6" strokeWidth="3" strokeDasharray="16 14" />
      {truck && (
        <g className="truck-g" transform="translate(380 292) scale(.5)">
          <Truck body="#FF5B2E" />
        </g>
      )}
    </svg>
  )
}

export function Interchange({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 520 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="520" height="440" fill="#5F7A45" />
      <path d="M0 80 Q130 40 260 110 T520 90 V0 H0Z" fill="#6E8A52" />
      <path d="M0 340 Q140 280 280 350 T520 330 V440 H0Z" fill="#53703C" />
      <g fill="none" strokeLinecap="round">
        <path d="M-10 300 C140 260 260 240 530 120" stroke="#2A2C30" strokeWidth="46" />
        <path d="M-10 130 C150 150 300 230 530 360" stroke="#2A2C30" strokeWidth="40" />
        <path d="M120 -10 C140 120 220 190 250 450" stroke="#2A2C30" strokeWidth="34" />
        <path d="M-10 300 C140 260 260 240 530 120" stroke="#E9E5D6" strokeWidth="2" strokeDasharray="14 12" />
        <path d="M-10 130 C150 150 300 230 530 360" stroke="#E9E5D6" strokeWidth="2" strokeDasharray="14 12" />
      </g>
      <circle cx="302" cy="198" r="9" fill="#FF5B2E" />
      <circle cx="302" cy="198" r="18" fill="#FF5B2E" opacity=".25" />
    </svg>
  )
}

export function RouteMap({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 420 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="420" height="320" fill="#E8EBEF" />
      {[40, 100, 160, 220, 280].map((y) => (
        <line key={y} x1="0" x2="420" y1={y} y2={y + 12} stroke="#D6DAE0" strokeWidth="14" />
      ))}
      {[60, 150, 250, 340].map((x) => (
        <line key={x} y1="0" y2="320" x1={x} x2={x - 18} stroke="#D6DAE0" strokeWidth="14" />
      ))}
      <path d="M50 250 C120 240 140 160 210 150 S330 110 370 50" fill="none" stroke="#FF5B2E" strokeWidth="6" strokeLinecap="round" />
      <circle cx="50" cy="250" r="10" fill="#121212" />
      <circle cx="370" cy="50" r="10" fill="#FF5B2E" />
      <circle cx="370" cy="50" r="20" fill="#FF5B2E" opacity=".25" />
    </svg>
  )
}
