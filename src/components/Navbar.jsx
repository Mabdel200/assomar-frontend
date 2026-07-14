import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/a-propos', label: 'À Propos' },
  { to: '/services', label: 'Nos Services' },
  { to: '/realisations', label: 'Réalisations' },
  { to: '/boutique', label: 'Boutique' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = ({ isActive }) => (isActive ? 'active' : '')

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <div className="nav-inner">
        <Link to="/" className="nav-logo" aria-label="ASSOMAR BUSINESS — Accueil">
          <img src="/images/logo.png" alt="Logo ASSOMAR BUSINESS" />
        </Link>
        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink>
            </li>
          ))}
          <li><NavLink to="/contact" className="nav-cta">Contact</NavLink></li>
          <li>
            <Link to="/connexion" className="nav-login">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 20c0-4 4-6 8-6s8 2 8 6"></path></svg>
              Se connecter
            </Link>
          </li>
        </ul>
        <button className="nav-burger" aria-label="Ouvrir le menu" onClick={() => setOpen((o) => !o)}>
          <span></span><span></span><span></span>
        </button>
      </div>
      <div className={`mob-panel ${open ? 'open' : ''}`}>
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)}>{l.label}</NavLink>
        ))}
        <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
        <Link to="/connexion" className="mob-login" onClick={() => setOpen(false)}>🔒 Se connecter</Link>
      </div>
    </nav>
  )
}
