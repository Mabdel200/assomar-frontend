import { useRef } from 'react'
import { Link } from 'react-router-dom'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'

export default function ProjectCarousel({ projects }) {
  const trackRef = useRef(null)

  const step = (dir) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector(':scope > *')
    const gap = parseFloat(getComputedStyle(track).gap || 22)
    const width = card ? card.getBoundingClientRect().width + gap : 360
    track.scrollBy({ left: dir * width, behavior: 'smooth' })
  }

  return (
    <Reveal className="main proj-section" id="realisations">
      <div className="s-inner">
        <div className="proj-header">
          <div>
            <span className="eyebrow u-c-indigo">Nos réalisations</span>
            <h2 className="s-title">Des projets qui font<br />la différence</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <Link to="/realisations" className="srv-lnk u-c-indigo" style={{ whiteSpace: 'nowrap' }}>Voir tout le portfolio →</Link>
            <div className="proj-nav">
              <button className="proj-nav-btn" aria-label="Projet précédent" onClick={() => step(-1)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <button className="proj-nav-btn" aria-label="Projet suivant" onClick={() => step(1)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>
          </div>
        </div>

        <div className="proj-track" ref={trackRef}>
          {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </div>
    </Reveal>
  )
}