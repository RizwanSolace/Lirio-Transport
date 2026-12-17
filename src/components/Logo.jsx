export function Mark({ size = 40, bg = '#FF5B2E', fg = '#FFFFFF', rail = '#121212' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="10" fill={bg} />
      <path d="M12 9h8v23h17v7H12z" fill={fg} />
      <path d="M9 9h2.5v30H9z" fill={rail} />
    </svg>
  )
}

export default function Logo({ light = false }) {
  return (
    <span className="logo">
      <Mark rail={light ? '#FFFFFF' : '#121212'} />
      <span className="logo-text">
        <b>lirio</b>
        <small>Transportation</small>
      </span>
    </span>
  )
}
