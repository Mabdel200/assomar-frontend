import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Realisations() {
  return (
    <div className="page-fade">
      <PageHeader
        crumb="Réalisations"
        title="Des projets qui parlent<br/>pour nous"
        subtitle="Une sélection de plateformes que nous avons conçues et déployées pour des clients aux besoins exigeants — du SaaS multi-tenant à la supervision IoT."
        blob2Class="hb-2-rose"
      />

      {/* STAT BAND */}
      <Reveal className="stat-band" as="div">
        <div className="stat-band-inner">
          <div className="stat-band-item"><div className="sb-num" style={{ color: '#A78BFA' }}>5+</div><div className="sb-lbl">Projets livrés</div></div>
          <div className="stat-band-item"><div className="sb-num" style={{ color: '#5EEAD4' }}>82km</div><div className="sb-lbl">Réseau supervisé (IoT)</div></div>
          <div className="stat-band-item"><div className="sb-num" style={{ color: '#FBBF24' }}>3</div><div className="sb-lbl">Secteurs couverts</div></div>
          <div className="stat-band-item"><div className="sb-num" style={{ color: '#FB7185' }}>100%</div><div className="sb-lbl">Solutions sur mesure</div></div>
        </div>
      </Reveal>

      {/* PROJECTS GRID */}
      <Reveal className="main">
        <div className="s-inner">
          <div className="srv-header">
            <div>
              <span className="eyebrow u-c-indigo">Portfolio complet</span>
              <h2 className="s-title">Chaque projet, une réponse<br />à un besoin précis</h2>
            </div>
            <p className="s-sub">Des plateformes SaaS aux systèmes IoT, en passant par les solutions de paiement — voici un aperçu de notre travail récent.</p>
          </div>
          <div className="proj-grid">
            {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </div>
      </Reveal>

      {/* CTA */}
      <Reveal className="cta-section" id="contact">
        <div className="cta-box">
          <span className="eyebrow cta-eyebrow u-inline-block u-jc-center" style={{ marginBottom: 14 }}>Votre projet, notre prochaine réalisation</span>
          <h2 className="cta-t">Un projet en tête ?<br /><span className="tg">Parlons-en</span></h2>
          <p className="cta-s">Décrivez-nous votre besoin, nous reviendrons vers vous sous 48h avec une première approche.</p>
          <div className="cta-btns">
            <Link to="/contact" className="btn-p"><span>Démarrer un projet</span></Link>
            <Link to="/services" className="btn-g"><span>Voir nos services</span></Link>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
