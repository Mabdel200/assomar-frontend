import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page-fade hero" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', paddingTop: 168 }}>
      <div className="hero-blob hb-1" aria-hidden="true"></div>
      <div className="hero-blob hb-2" aria-hidden="true"></div>
      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1280, margin: '0 auto', textAlign: 'center', width: '100%' }}>
        <div className="hero-tag" style={{ margin: '0 auto 24px' }}><span className="hero-tag-dot"></span>Erreur 404</div>
        <h1 className="hero-h1" style={{ marginBottom: 20 }}>Cette page n'existe pas<br />(encore).</h1>
        <p className="hero-sub" style={{ margin: '0 auto 34px' }}>La page que vous cherchez a peut-être été déplacée. Revenez à l'accueil pour continuer votre navigation.</p>
        <Link to="/" className="btn-p" style={{ display: 'inline-flex' }}><span>Retour à l'accueil</span></Link>
      </div>
    </div>
  )
}
