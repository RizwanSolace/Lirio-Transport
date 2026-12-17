import { Link } from 'react-router-dom'
import { useState } from 'react'

export function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Pill({ to, children, tone = 'orange', onClick, type }) {
  const inner = (
    <>
      <span>{children}</span>
      <span className="pill-dot"><Arrow /></span>
    </>
  )
  const cls = `pill pill-${tone}`
  if (to) return <Link className={cls} to={to}>{inner}</Link>
  return <button className={cls} type={type || 'button'} onClick={onClick}>{inner}</button>
}

export function Tag({ children, dark = false }) {
  return <span className={`tag ${dark ? 'tag-dark' : ''}`}>{children}</span>
}

export function Hl({ children }) {
  return <em className="hl">{children}</em>
}

export function Accordion({ items, linkTo = '/services' }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="acc">
      {items.map((s, i) => {
        const on = open === i
        return (
          <div key={s.code} className={`acc-item ${on ? 'on' : ''}`}>
            <button
              type="button"
              className="acc-head"
              aria-expanded={on}
              onClick={() => setOpen(on ? -1 : i)}
            >
              <span>{s.name}</span>
              <span className="acc-plus" aria-hidden="true">{on ? '\u2212' : '+'}</span>
            </button>
            {on && (
              <div className="acc-body">
                <p>{s.long}</p>
                <Link to={linkTo} className="learn">Learn more</Link>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
