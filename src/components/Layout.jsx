import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import { Pill } from './UI.jsx'

const NAV = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/about', 'About'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => setOpen(false), [loc.pathname])
  return (
    <header className="hdr">
      <div className="hdr-bar">
        <Link to="/" aria-label="Lirio Transportation, home"><Logo /></Link>
        <nav className="hdr-nav" aria-label="Main">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
          ))}
        </nav>
        <a className="dispatcher-link" href="tel:+14149288787">414-928-8787</a>
        <div className="hdr-cta"><Pill to="/quote">Get a quote</Pill></div>
        <button
          type="button"
          className="burger"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span />
        </button>
      </div>
      {open && (
        <nav className="hdr-menu" aria-label="Mobile">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
          ))}
          <a href="tel:+14149288787">Call dispatcher: 414-928-8787</a>
          <NavLink to="/quote">Get a quote</NavLink>
        </nav>
      )}
    </header>
  )
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr-top">
        <div className="ftr-brand">
          <Logo light />
          <p>Freight transport and courier services nationwide. Residential and commercial delivery, safely and on time.</p>
        </div>
        <div>
          <h4>Services</h4>
          <Link to="/services">Less-than-Truckload</Link>
          <Link to="/services">Reefer Loads</Link>
          <Link to="/services">Full Truckload</Link>
          <Link to="/services">Appliance Delivery</Link>
          <Link to="/services">National Distribution</Link>
          <Link to="/services">On Demand Delivery</Link>
          <Link to="/services">Furniture Assembly</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About</Link>
          <Link to="/quote">Get a quote</Link>
          <Link to="/services">Services</Link>
        </div>
        <div>
          <h4>Dispatch desk</h4>
          <a href="tel:+14149288787">Dispatcher: 414-928-8787</a>
          <Link to="/quote">Request a freight quote</Link>
        </div>
      </div>
      <div className="ftr-bot">
        <span>&copy; 2026 Lirio Transportation LLC. All rights reserved.</span>
      </div>
    </footer>
  )
}
