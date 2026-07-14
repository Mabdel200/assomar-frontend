import { Link } from 'react-router-dom'

export default function PageHeader({ crumb, title, subtitle, blob2Class = '', bg = 'var(--paper-violet)' }) {
  return (
    <section className="pg-header" style={{ background: bg }}>
      <div className="hero-blob hb-1" aria-hidden="true"></div>
      <div className={`hero-blob hb-2 ${blob2Class}`} aria-hidden="true"></div>
      <div className="pg-crumb">
        <Link to="/">Accueil</Link>
        <span className="sep">/</span>
        <span className="cur">{crumb}</span>
      </div>
      <h1 className="pg-title" dangerouslySetInnerHTML={{ __html: title }}></h1>
      {subtitle && <p className="pg-sub">{subtitle}</p>}
    </section>
  )
}
