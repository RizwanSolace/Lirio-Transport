export function Mark({ size = 40, bg = '#121212', fg = '#FFFFFF', rail = '#FF5B2E' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="13" fill={bg} />
      <path d="M14 10v22a4 4 0 0 0 4 4h15" fill="none" stroke={fg} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m28 29 6 7-6 7" fill="none" stroke={rail} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Logo({ light = false }) {
  return (
    <span className="logo">
      <Mark />
      <span className="logo-text">
        <b>lirio</b>
        <small>Transportation</small>
      </span>
    </span>
  )
}
