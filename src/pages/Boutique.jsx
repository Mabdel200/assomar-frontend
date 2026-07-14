import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { categories } from '../data/products'
import { fetchProducts } from '../api/products'

export default function Boutique() {
  const [products, setProducts] = useState([])
  const [active, setActive] = useState('all')

  useEffect(() => {
    fetchProducts().then(setProducts)
  }, [])

  const visible = active === 'all' ? products : products.filter((p) => p.category === active)

  return (
    <div className="page-fade">
      <PageHeader
        crumb="Boutique"
        title="Du matériel informatique<br/>fiable, au juste prix"
        subtitle="Ordinateurs, réseaux, accessoires et logiciels — sélectionnés pour leur robustesse. Catalogue et disponibilité confirmés sur devis."
        blob2Class="hb-1-amber"
        bg="var(--paper-amber)"
      />

      <Reveal className="main">
        <div className="s-inner">
          <div className="pf-bar">
            {categories.map((c) => (
              <button
                key={c.key}
                className={`pf-btn ${active === c.key ? 'active' : ''}`}
                onClick={() => setActive(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="pgrid">
            {visible.map((p) => (
              <div className="pcard" key={p.id}>
                <div className="pcard-vis" style={{ background: p.gradient }}>
                  {p.badge && <span className="pcard-badge">{p.badge}</span>}
                  <span className="pcv-icon">{p.icon}</span>
                </div>
                <div className="pcard-body">
                  <div className="pcard-cat">{p.categoryLabel}</div>
                  <div className="pcard-t">{p.name}</div>
                  <div className="pcard-foot">
                    <div className="pcard-price"><small>Prix</small><br />{p.price}</div>
                    <Link to="/contact" className="pcard-add" aria-label={`Demander un devis pour ${p.name}`}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5v14"></path></svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40, background: '#fff', border: '1px solid var(--line)', borderRadius: 18, padding: '22px 26px', display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: '0.96rem', marginBottom: 4 }}>Vous ne trouvez pas ce qu'il vous faut ?</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Notre catalogue complet est mis à jour régulièrement selon les disponibilités fournisseurs.</div>
            </div>
            <Link to="/contact" className="btn-p" style={{ whiteSpace: 'nowrap' }}><span>Demander un devis</span></Link>
          </div>
        </div>
      </Reveal>

      <Reveal className="cta-section" id="contact">
        <div className="cta-box">
          <span className="eyebrow cta-eyebrow u-inline-block u-jc-center" style={{ marginBottom: 14 }}>Achat groupé ou institutionnel ?</span>
          <h2 className="cta-t">Équipons <span className="tg">votre structure</span></h2>
          <p className="cta-s">Écoles, PME, administrations — nous accompagnons les achats de matériel en volume avec des conditions dédiées.</p>
          <div className="cta-btns">
            <Link to="/contact" className="btn-p"><span>Demander un devis groupé</span></Link>
            <a href="https://wa.me/237691093443" className="btn-g" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span></a>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
