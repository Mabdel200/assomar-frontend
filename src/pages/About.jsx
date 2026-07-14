import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'

const VALUES = [
  { c: 'violet', title: 'Authenticité', text: 'Nous disons les choses telles qu\'elles sont, même quand ce n\'est pas ce que le client espère entendre.', icon: <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z" /> },
  { c: 'teal', title: 'Qualité', text: 'Chaque livrable est testé, documenté et pensé pour durer — pas juste pour fonctionner le jour de la livraison.', icon: <><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.5 2.5 5-5" /></> },
  { c: 'amber', title: 'Proximité client', text: 'Nous restons joignables et présents après la livraison — un partenaire, pas juste un prestataire ponctuel.', icon: <path d="M12 21s-7-4.35-9.5-8.5C.5 8 3 4 7 4c2 0 3.5 1 5 3 1.5-2 3-3 5-3 4 0 6.5 4 4.5 8.5C19 16.65 12 21 12 21z" /> },
  { c: 'rose', title: 'Innovation', text: 'Nous restons en veille permanente pour proposer les technologies les plus pertinentes, pas les plus à la mode.', icon: <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8z" /> },
]

const TIMELINE = [
  { y: 'Lancement', t: "Naissance d'ASSOMAR BUSINESS", d: 'Démarrage à Yaoundé avec une offre centrée sur le dépannage, le commerce informatique et la formation bureautique.' },
  { y: 'Étape 2', t: 'Premiers projets de développement sur mesure', d: 'Élargissement vers le développement web et la conception de plateformes métier pour des clients institutionnels.' },
  { y: 'Étape 3', t: 'Diversification technique', d: 'Livraison de projets à plus forte valeur ajoutée : plateformes SaaS multi-tenant, supervision IoT, systèmes de paiement.' },
  { y: "Aujourd'hui", t: 'Présence élargie & nouvelle identité digitale', d: 'Présence à Garoua, nouveau site web, et une offre structurée en cinq pôles : IT, commerce, dépannage, formation et conseil.' },
]

export default function About() {
  return (
    <div className="page-fade">
      <PageHeader
        crumb="À Propos"
        title="L'humain et la technologie,<br/>au service de votre croissance"
        subtitle="ASSOMAR BUSINESS accompagne entreprises, institutions et particuliers avec des solutions numériques pensées pour les réalités locales — de Yaoundé à Garoua."
      />

      {/* STORY */}
      <Reveal className="main">
        <div className="s-inner">
          <div className="split">
            <div>
              <span className="eyebrow u-c-violet">Notre histoire</span>
              <h2 className="s-title">Née d'une conviction simple :<br />la technologie doit servir tout le monde</h2>
              <p className="s-sub" style={{ marginBottom: 18 }}>ASSOMAR BUSINESS est né du constat que trop d'entreprises, d'écoles et d'administrations camerounaises restent freinées par un accès limité à des solutions numériques adaptées à leur contexte réel — pas des solutions importées telles quelles, mais pensées pour le terrain.</p>
              <p className="s-sub">Depuis Yaoundé, et aujourd'hui présents à Garoua, nous combinons développement sur mesure, formation professionnelle, commerce informatique et support technique pour accompagner nos clients à chaque étape de leur transformation digitale.</p>
            </div>
            <div className="split-media" style={{ background: 'linear-gradient(155deg,var(--ink-2),var(--ink))' }}>
              <div style={{ position: 'relative', zIndex: 2, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 18, padding: 40 }}>
                <div style={{ width: 84, height: 84, borderRadius: 22, background: 'linear-gradient(135deg,var(--violet),var(--violet-2))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px rgba(109,40,217,.35)' }}>
                  <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="8 6 2 12 8 18"></polyline><polyline points="16 6 22 12 16 18"></polyline></svg>
                </div>
                <div className="u-center">
                  <div style={{ fontFamily: "'Sora',sans-serif", color: '#fff', fontWeight: 700, fontSize: '1.1rem', marginBottom: 6 }}>Pensé pour le Cameroun</div>
                  <div style={{ color: 'var(--muted-dark)', fontSize: '0.85rem', maxWidth: 260 }}>Des solutions adaptées à la connectivité, aux usages et aux budgets locaux.</div>
                </div>
              </div>
              <div className="sm-badge" style={{ margin: 0, position: 'absolute', bottom: 18, left: 18 }}>
                <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.68rem', fontWeight: 700, color: 'var(--violet)', marginBottom: 2 }}>📍 BASÉ À</div>
                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: '0.92rem' }}>Yaoundé & Garoua</div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* MISSION / VISION */}
      <Reveal className="main no-pt">
        <div className="s-inner">
          <div className="mv-grid">
            <div className="mv-card mv-1">
              <div className="mv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"></polygon></svg></div>
              <h3>Notre mission</h3>
              <p>Rendre la technologie accessible et pertinente pour chaque organisation camerounaise, en livrant des solutions robustes, sur mesure et durables — pas des projets qui restent sur l'étagère.</p>
            </div>
            <div className="mv-card mv-2">
              <div className="mv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg></div>
              <h3>Notre vision</h3>
              <p>Devenir la référence IT pour les PME, écoles et institutions d'Afrique centrale — un partenaire de confiance, du premier devis jusqu'au suivi de long terme.</p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* VALUES */}
      <Reveal className="main no-pt">
        <div className="s-inner">
          <div style={{ marginBottom: 40 }}>
            <span className="eyebrow u-c-amber">Nos valeurs</span>
            <h2 className="s-title">Ce qui guide chacune<br />de nos décisions</h2>
          </div>
          <div className="val-grid">
            {VALUES.map((v) => (
              <div className="val-card" data-c={v.c} key={v.title}>
                <div className="vi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{v.icon}</svg></div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* TIMELINE */}
      <Reveal className="main ap-section">
        <div className="s-inner">
          <div style={{ maxWidth: 640, marginBottom: 48 }}>
            <span className="eyebrow u-c-violet">Notre parcours</span>
            <h2 className="s-title">Une croissance construite<br />projet après projet</h2>
          </div>
          <div className="tl">
            {TIMELINE.map((item) => (
              <div className="tl-item" key={item.t}>
                <div className="tl-dot"></div>
                <div className="tl-y">{item.y}</div>
                <div className="tl-t">{item.t}</div>
                <div className="tl-d">{item.d}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* STAT BAND */}
      <Reveal className="stat-band" as="div">
        <div className="stat-band-inner">
          <div className="stat-band-item"><div className="sb-num" style={{ color: '#A78BFA' }}>50+</div><div className="sb-lbl">Clients accompagnés</div></div>
          <div className="stat-band-item"><div className="sb-num" style={{ color: '#5EEAD4' }}>4</div><div className="sb-lbl">Domaines d'expertise</div></div>
          <div className="stat-band-item"><div className="sb-num" style={{ color: '#FBBF24' }}>2</div><div className="sb-lbl">Villes couvertes</div></div>
          <div className="stat-band-item"><div className="sb-num" style={{ color: '#FB7185' }}>7</div><div className="sb-lbl">Étapes méthodologiques</div></div>
        </div>
      </Reveal>

      {/* SECTORS */}
      <Reveal className="main tgt-section" id="secteurs">
        <div className="s-inner">
          <div className="u-center">
            <span className="eyebrow u-c-amber u-jc-center">Secteurs servis</span>
            <h2 className="s-title">Des solutions pour chaque secteur</h2>
          </div>
          <div className="tgt-grid">
            <div className="tgt-card">
              <div className="tgt-ico-w" style={{ background: 'linear-gradient(135deg,var(--violet),var(--violet-2))' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21V9l9-6 9 6v12"></path><path d="M9 21v-8h6v8"></path></svg></div>
              <div className="tgt-n">Établissements scolaires</div>
              <div className="tgt-d">Équipement, logiciels éducatifs, maintenance IT</div>
            </div>
            <div className="tgt-card">
              <div className="tgt-ico-w" style={{ background: 'linear-gradient(135deg,var(--blue),#60A5FA)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"></path><path d="M6 12v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5"></path></svg></div>
              <div className="tgt-n">Universités & Centres de formation</div>
              <div className="tgt-d">Plateformes LMS, ERP académique, formation IT</div>
            </div>
            <div className="tgt-card">
              <div className="tgt-ico-w" style={{ background: 'linear-gradient(135deg,var(--teal),#14B8A6)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="12" rx="2"></rect><path d="M8 8V6a4 4 0 0 1 8 0v2"></path></svg></div>
              <div className="tgt-n">PME & Entreprises</div>
              <div className="tgt-d">Digitalisation, site web, CRM, logiciels métier</div>
            </div>
            <div className="tgt-card">
              <div className="tgt-ico-w" style={{ background: 'linear-gradient(135deg,var(--rose),#F472B6)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="3" width="16" height="18" rx="1"></rect><path d="M9 7h6M9 11h6M9 15h4"></path></svg></div>
              <div className="tgt-n">Administrations</div>
              <div className="tgt-d">Portails, archivage numérique, formation agents</div>
            </div>
            <div className="tgt-card">
              <div className="tgt-ico-w" style={{ background: 'linear-gradient(135deg,var(--amber),#FB923C)' }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path></svg></div>
              <div className="tgt-n">ONG & Associations</div>
              <div className="tgt-d">Outils de gestion de projets, reporting, CRM</div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* CTA */}
      <Reveal className="cta-section" id="contact">
        <div className="cta-box">
          <span className="eyebrow cta-eyebrow u-inline-block u-jc-center" style={{ marginBottom: 14 }}>Envie de collaborer ?</span>
          <h2 className="cta-t">Parlons de <span className="tg">votre projet</span></h2>
          <p className="cta-s">Notre équipe est disponible pour échanger sur vos besoins et vous proposer une première approche.</p>
          <div className="cta-btns">
            <Link to="/contact" className="btn-p"><span>Nous contacter</span></Link>
            <Link to="/services" className="btn-g"><span>Voir nos services</span></Link>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
