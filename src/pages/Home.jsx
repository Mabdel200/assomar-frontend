import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import TypedText from '../components/TypedText'
import ProjectCarousel from '../components/ProjectCarousel'
import { projects } from '../data/projects'

const MARQUEE_ITEMS = [
  'IT Services', 'Développement Web', 'Formation Professionnelle', 'Commerce Informatique',
  'Dépannage & Réparation', 'Solutions Cloud', 'Applications Mobile', 'ERP & Gestion',
  'Réseaux & Infrastructure', 'Transformation Digitale',
]

export default function Home() {
  return (
    <div className="page-fade">
      {/* HERO */}
      <section className="hero" aria-label="ASSOMAR BUSINESS — Accueil">
        <div className="hero-blob hb-1" aria-hidden="true"></div>
        <div className="hero-blob hb-2" aria-hidden="true"></div>
        <div className="hero-inner">
          <div>
            <div className="hero-tag"><span className="hero-tag-dot"></span>Votre partenaire technologique de confiance</div>
            <h1 className="hero-h1">
              <span className="l1">Transformer les défis</span>
              <TypedText className="l2" words={["d'aujourd'hui en solutions", "les défis en opportunités", "le numérique en impact"]} />
              <span className="l3">de demain.</span>
            </h1>
            <p className="hero-sub">
              ASSOMAR BUSINESS conçoit et déploie des solutions numériques adaptées aux réalités locales — développement web, formation, maintenance IT et commerce informatique, au service de votre croissance.
            </p>
            <div className="hero-btns">
              <Link to="/services" className="btn-p"><span>Découvrir nos services</span><span>→</span></Link>
              <Link to="/contact" className="btn-g"><span>Prendre contact</span></Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item"><div className="stat-num" style={{ color: 'var(--violet)' }}>50+</div><div className="stat-lbl">Clients accompagnés</div></div>
              <div className="stat-item"><div className="stat-num" style={{ color: 'var(--teal)' }}>4</div><div className="stat-lbl">Domaines d'expertise</div></div>
              <div className="stat-item"><div className="stat-num" style={{ color: '#D97706' }}>100%</div><div className="stat-lbl">Engagement qualité</div></div>
              <div className="stat-item"><div className="stat-num" style={{ color: 'var(--rose)' }}>7</div><div className="stat-lbl">Étapes méthodologiques</div></div>
            </div>
          </div>

          <div className="hero-vis" aria-hidden="true">
            <div className="device">
              <div className="device-screen">
                <div className="ds-dots"><span></span><span></span><span></span></div>
                <div className="ds-bar" style={{ width: '70%', background: 'linear-gradient(90deg,var(--violet),var(--violet-2))' }}></div>
                <div className="ds-bar" style={{ width: '45%', background: 'var(--paper-violet)' }}></div>
                <div className="ds-bar" style={{ width: '55%', background: 'var(--paper-violet)' }}></div>
                <div className="ds-row">
                  <div className="ds-card" style={{ background: 'linear-gradient(150deg,var(--teal),#14B8A6)' }}></div>
                  <div className="ds-card" style={{ background: 'linear-gradient(150deg,var(--amber),#FB923C)' }}></div>
                  <div className="ds-card" style={{ background: 'linear-gradient(150deg,var(--blue),#60A5FA)' }}></div>
                </div>
              </div>
            </div>
            <div className="floating-chip fc-1"><span className="fc-swatch" style={{ background: 'linear-gradient(135deg,var(--violet),var(--violet-2))' }}>🌐</span>Développement Web</div>
            <div className="floating-chip fc-2"><span className="fc-swatch" style={{ background: 'linear-gradient(135deg,var(--teal),#14B8A6)' }}>🔧</span>Support Technique</div>
            <div className="floating-chip fc-3"><span className="fc-swatch" style={{ background: 'linear-gradient(135deg,var(--rose),#F472B6)' }}>📱</span>Solutions Mobile</div>
            <div className="floating-chip fc-4"><span className="fc-swatch" style={{ background: 'linear-gradient(135deg,var(--amber),#FB923C)' }}>🎓</span>Formation Pro</div>
          </div>
        </div>

        {/* MARQUEE */}
        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <div className="mq-item" key={i}><span className="mq-dot"></span>{item}</div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <Reveal className="main" id="services">
        <div className="s-inner">
          <div className="srv-header">
            <div>
              <span className="eyebrow u-c-violet">Nos domaines d'expertise</span>
              <h2 className="s-title">Ce que nous faisons<br />pour vous</h2>
            </div>
            <p className="s-sub">De la conception à l'implémentation, nous couvrons l'ensemble de la chaîne de valeur numérique — avec rigueur, qualité et proximité client.</p>
          </div>
          <div className="srv-grid">
            <div className="srv-card" data-c="violet">
              <div className="srv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="8 6 2 12 8 18"></polyline><polyline points="16 6 22 12 16 18"></polyline></svg></div>
              <h3 className="srv-t">Services IT & Développement</h3>
              <p className="srv-d">Applications web, mobiles, ERP sur mesure et solutions cloud conçus précisément pour répondre à vos besoins métier.</p>
              <Link to="/services" className="srv-lnk">En savoir plus →</Link>
            </div>
            <div className="srv-card" data-c="amber">
              <div className="srv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.4"></circle><circle cx="18" cy="20" r="1.4"></circle><path d="M2.5 3h2.4l2.32 11.6a2 2 0 0 0 2 1.6h7.72a2 2 0 0 0 2-1.6L20.5 7H6"></path></svg></div>
              <h3 className="srv-t">Commerce Informatique</h3>
              <p className="srv-d">Vente d'ordinateurs, serveurs, périphériques et accessoires. Matériel professionnel sélectionné pour la performance.</p>
              <Link to="/boutique" className="srv-lnk">Voir la boutique →</Link>
            </div>
            <div className="srv-card" data-c="teal">
              <div className="srv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 1.4 1.4l2.6-2.6a5 5 0 0 1-6.7 6.7l-6 6a1.5 1.5 0 0 1-2.1-2.1l6-6a5 5 0 0 1 6.7-6.7z"></path></svg></div>
              <h3 className="srv-t">Dépannage & Réparation</h3>
              <p className="srv-d">Diagnostic rapide et intervention sur site ou en atelier. Contrats de maintenance préventive dédiés.</p>
              <Link to="/contact" className="srv-lnk">Demander une intervention →</Link>
            </div>
            <div className="srv-card" data-c="rose">
              <div className="srv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"></path><path d="M6 12v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5"></path></svg></div>
              <h3 className="srv-t">Formation Professionnelle</h3>
              <p className="srv-d">Formations en développement web, IA, réseaux et infographie — pour particuliers, entreprises et institutions.</p>
              <Link to="/services" className="srv-lnk">Voir les programmes →</Link>
            </div>
            <div className="srv-card" data-c="blue">
              <div className="srv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"></path></svg></div>
              <h3 className="srv-t">Réseaux & Infrastructure</h3>
              <p className="srv-d">Installation, configuration et sécurisation de réseaux LAN/WAN pour entreprises, écoles et institutions.</p>
              <Link to="/contact" className="srv-lnk">Obtenir un devis →</Link>
            </div>
            <div className="srv-card" data-c="green">
              <div className="srv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"></polygon></svg></div>
              <h3 className="srv-t">Conseil & Transformation Digitale</h3>
              <p className="srv-d">Audit, roadmap, choix des outils et pilotage de votre transition numérique — de A à Z.</p>
              <Link to="/contact" className="srv-lnk">Discutons de votre projet →</Link>
            </div>
          </div>
        </div>
      </Reveal>

      {/* REALISATIONS */}
      <ProjectCarousel projects={projects} />

      {/* METHOD */}
      <Reveal className="main ap-section" id="about">
        <div className="s-inner">
          <div className="ap-grid">
            <div>
              <span className="eyebrow u-c-violet">Notre méthode</span>
              <h2 className="s-title">Une approche en 7 étapes<br />centrée sur vos résultats</h2>
              <p className="s-sub" style={{ marginBottom: 36 }}>Chez ASSOMAR BUSINESS, aucune solution pertinente ne peut être construite sans comprendre profondément le besoin. Le client est toujours au centre.</p>
              <div className="ap-steps">
                {[
                  ['01', 'Écouter', 'Comprendre votre contexte, vos attentes et vos contraintes.'],
                  ['02', 'Analyser', 'Identifier les causes réelles du problème à résoudre.'],
                  ['03', 'Comprendre', 'Approfondir les enjeux métier et techniques de votre environnement.'],
                  ['04', 'Proposer', 'Concevoir une solution adaptée, réaliste et budgétée.'],
                  ['05', 'Valider', 'Travailler avec vous pour confirmer la pertinence de la solution.'],
                  ['06', 'Implémenter', 'Déployer avec professionnalisme dans les délais convenus.'],
                  ['07', 'Suivre', 'Accompagner, mesurer et améliorer en continu.'],
                ].map(([n, t, d]) => (
                  <div className="ap-step" key={n}>
                    <div className="ap-n">{n}</div>
                    <div>
                      <div className="ap-t">{t}</div>
                      <div className="ap-d">{d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="ap-card">
                <div className="ap-card-glow"></div>
                <p className="ap-quote">"Nous ne livrons pas uniquement un service — nous assurons <em>un résultat durable</em>."</p>
                <div className="val-chips">
                  {['Authenticité', 'Qualité', 'Confiance', 'Innovation', 'Proximité client', 'Impact local'].map((v) => (
                    <div className="val-chip" key={v}><span className="val-dot"></span>{v}</div>
                  ))}
                </div>
                <div style={{ marginTop: 36, paddingTop: 28, borderTop: '1px solid rgba(255,255,255,0.14)', position: 'relative' }}>
                  <div className="ap-tags-t">Nous accompagnons</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                    {['Écoles & Lycées', 'PME', 'Administrations', 'ONG', 'Universités', 'Cabinets médicaux'].map((t) => (
                      <span className="ap-tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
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
          <span className="eyebrow cta-eyebrow u-inline-block u-jc-center" style={{ marginBottom: 14 }}>Prêt à démarrer ?</span>
          <h2 className="cta-t">Construisons <span className="tg">votre solution</span> ensemble</h2>
          <p className="cta-s">Partagez-nous votre défi. En 48h, nous vous proposons une première approche — sans engagement.</p>
          <div className="cta-btns">
            <a href="mailto:assomarbusiness7972@gmail.com" className="btn-p"><span>Nous écrire</span></a>
            <a href="https://wa.me/237691093443" className="btn-g" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span></a>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
