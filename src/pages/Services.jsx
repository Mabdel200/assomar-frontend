import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Accordion from '../components/Accordion'

const CHECK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
)

const FAQ = [
  { q: 'Combien de temps prend un projet de développement web ?', a: "Cela dépend de la complexité : un site vitrine peut être livré en 1 à 2 semaines, tandis qu'une plateforme métier sur mesure prend généralement 4 à 12 semaines selon le périmètre validé ensemble en amont." },
  { q: 'Proposez-vous un support après la livraison ?', a: 'Oui. Chaque projet inclut une période de suivi, et nous proposons des contrats de maintenance mensuels ou annuels pour les besoins de plus long terme.' },
  { q: 'Travaillez-vous avec des clients hors de Yaoundé et Garoua ?', a: "Oui, une grande partie de notre travail de développement se fait à distance. Les interventions matérielles sont priorisées dans nos zones de couverture directe." },
  { q: 'Comment se déroule le paiement ?', a: "Un acompte est demandé au démarrage, le solde étant échelonné selon les jalons du projet, définis ensemble dans le devis initial." },
  { q: 'Puis-je démarrer avec un simple besoin de formation ?', a: 'Tout à fait — nos formations bureautique, IA et développement sont accessibles indépendamment de tout projet technique.' },
]

export default function Services() {
  return (
    <div className="page-fade">
      <PageHeader
        crumb="Nos Services"
        title="Des solutions numériques pensées<br/>pour votre réalité"
        subtitle="De la conception à la maintenance, ASSOMAR BUSINESS couvre l'ensemble de la chaîne de valeur numérique pour les entreprises, écoles et institutions."
        blob2Class="hb-2-teal"
      />

      {/* PROCESS STRIP */}
      <Reveal className="main">
        <div className="s-inner">
          <div className="u-center" style={{ marginBottom: 40 }}>
            <span className="eyebrow u-c-violet u-jc-center">Comment nous travaillons</span>
            <h2 className="s-title">Une méthode simple,<br />des résultats concrets</h2>
          </div>
          <div className="pstrip">
            <div className="pstrip-item"><div className="pstrip-n">01</div><div className="pstrip-t">Écoute & analyse</div><div className="pstrip-d">Nous cadrons précisément votre besoin et son contexte.</div></div>
            <div className="pstrip-item"><div className="pstrip-n">02</div><div className="pstrip-t">Proposition</div><div className="pstrip-d">Une solution réaliste, budgétée et adaptée à vos contraintes.</div></div>
            <div className="pstrip-item"><div className="pstrip-n">03</div><div className="pstrip-t">Réalisation</div><div className="pstrip-d">Développement ou intervention avec points d'étape réguliers.</div></div>
            <div className="pstrip-item"><div className="pstrip-n">04</div><div className="pstrip-t">Suivi</div><div className="pstrip-d">Accompagnement, maintenance et amélioration continue.</div></div>
          </div>
          <div className="u-center" style={{ marginTop: 28 }}>
            <Link to="/a-propos" className="srv-lnk u-c-violet">Découvrir notre méthode complète en 7 étapes →</Link>
          </div>
        </div>
      </Reveal>

      {/* SERVICES GRID */}
      <Reveal className="main no-pt" id="services">
        <div className="s-inner">
          <div className="srv-header">
            <div>
              <span className="eyebrow u-c-amber">Nos domaines d'expertise</span>
              <h2 className="s-title">Six pôles, un seul<br />objectif : votre réussite</h2>
            </div>
            <p className="s-sub">Chaque service peut être mobilisé seul ou combiné dans un accompagnement global, selon vos priorités du moment.</p>
          </div>
          <div className="srv-grid">
            <div className="srv-card" data-c="violet">
              <div className="srv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="8 6 2 12 8 18"></polyline><polyline points="16 6 22 12 16 18"></polyline></svg></div>
              <h3 className="srv-t">Services IT & Développement</h3>
              <p className="srv-d">Applications web, mobiles, ERP sur mesure et solutions cloud. Nous concevons des outils qui collent précisément à vos processus métier, pas l'inverse.</p>
              <Link to="/contact" className="srv-lnk">Démarrer un projet →</Link>
            </div>
            <div className="srv-card" data-c="amber">
              <div className="srv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.4"></circle><circle cx="18" cy="20" r="1.4"></circle><path d="M2.5 3h2.4l2.32 11.6a2 2 0 0 0 2 1.6h7.72a2 2 0 0 0 2-1.6L20.5 7H6"></path></svg></div>
              <h3 className="srv-t">Commerce Informatique</h3>
              <p className="srv-d">Vente d'ordinateurs, serveurs, périphériques et accessoires professionnels — sélectionnés pour leur fiabilité et leur rapport qualité-prix.</p>
              <Link to="/boutique" className="srv-lnk">Voir la boutique →</Link>
            </div>
            <div className="srv-card" data-c="teal">
              <div className="srv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 1.4 1.4l2.6-2.6a5 5 0 0 1-6.7 6.7l-6 6a1.5 1.5 0 0 1-2.1-2.1l6-6a5 5 0 0 1 6.7-6.7z"></path></svg></div>
              <h3 className="srv-t">Dépannage & Réparation</h3>
              <p className="srv-d">Diagnostic rapide, intervention sur site ou en atelier, et contrats de maintenance préventive pour éviter les pannes coûteuses.</p>
              <Link to="/contact" className="srv-lnk">Demander une intervention →</Link>
            </div>
            <div className="srv-card" data-c="rose">
              <div className="srv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"></path><path d="M6 12v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5"></path></svg></div>
              <h3 className="srv-t">Formation Professionnelle</h3>
              <p className="srv-d">Bureautique, développement web, IA appliquée, réseaux et infographie — pour particuliers, entreprises et institutions, en présentiel.</p>
              <Link to="/contact" className="srv-lnk">Voir les programmes →</Link>
            </div>
            <div className="srv-card" data-c="blue">
              <div className="srv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"></path></svg></div>
              <h3 className="srv-t">Réseaux & Infrastructure</h3>
              <p className="srv-d">Installation, configuration et sécurisation de réseaux LAN/WAN pour entreprises, écoles et institutions, du câblage à la supervision.</p>
              <Link to="/contact" className="srv-lnk">Obtenir un devis →</Link>
            </div>
            <div className="srv-card" data-c="green">
              <div className="srv-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"></polygon></svg></div>
              <h3 className="srv-t">Conseil & Transformation Digitale</h3>
              <p className="srv-d">Audit de l'existant, feuille de route, choix des outils et pilotage de votre transition numérique — de A à Z, à votre rythme.</p>
              <Link to="/contact" className="srv-lnk">Discutons de votre projet →</Link>
            </div>
          </div>
        </div>
      </Reveal>

      {/* PRICING */}
      <Reveal className="main ap-section">
        <div className="s-inner">
          <div className="u-center" style={{ marginBottom: 44 }}>
            <span className="eyebrow u-c-violet u-jc-center">Formules</span>
            <h2 className="s-title">Une offre adaptée<br />à chaque taille de projet</h2>
            <p className="s-sub u-center" style={{ margin: '14px auto 0' }}>Ces formules sont indicatives — chaque devis est personnalisé selon votre besoin réel.</p>
          </div>
          <div className="price-grid">
            <div className="price-card">
              <div className="price-name">Essentiel</div>
              <div className="price-desc">Pour démarrer ou traiter un besoin ponctuel</div>
              <div className="price-val">Sur devis</div>
              <ul className="price-feats">
                <li>{CHECK}Intervention ou dépannage ponctuel</li>
                <li>{CHECK}Site vitrine ou landing page</li>
                <li>{CHECK}Support par email</li>
              </ul>
              <Link to="/contact" className="price-cta">Demander un devis</Link>
            </div>
            <div className="price-card pop">
              <div className="price-pop-tag">Le plus demandé</div>
              <div className="price-name">Business</div>
              <div className="price-desc">Pour une solution métier sur mesure</div>
              <div className="price-val">Sur devis</div>
              <ul className="price-feats">
                <li>{CHECK}Application web ou mobile sur mesure</li>
                <li>{CHECK}Accompagnement projet dédié</li>
                <li>{CHECK}Formation de vos équipes incluse</li>
                <li>{CHECK}Maintenance 3 mois offerte</li>
              </ul>
              <Link to="/contact" className="price-cta">Demander un devis</Link>
            </div>
            <div className="price-card">
              <div className="price-name">Sur-mesure</div>
              <div className="price-desc">Pour les projets complexes et institutionnels</div>
              <div className="price-val">Sur devis</div>
              <ul className="price-feats">
                <li>{CHECK}Plateformes multi-utilisateurs / SaaS</li>
                <li>{CHECK}Infrastructure réseau complète</li>
                <li>{CHECK}Contrat de maintenance annuel</li>
                <li>{CHECK}Chef de projet dédié</li>
              </ul>
              <Link to="/contact" className="price-cta">Discutons-en</Link>
            </div>
          </div>
        </div>
      </Reveal>

      {/* FAQ */}
      <Reveal className="main">
        <div className="s-inner max-w-820">
          <div className="u-center" style={{ marginBottom: 40 }}>
            <span className="eyebrow u-c-teal u-jc-center">Questions fréquentes</span>
            <h2 className="s-title">Tout ce que vous devez savoir</h2>
          </div>
          <Accordion items={FAQ} />
        </div>
      </Reveal>

      {/* CTA */}
      <Reveal className="cta-section" id="contact">
        <div className="cta-box">
          <span className="eyebrow cta-eyebrow u-inline-block u-jc-center" style={{ marginBottom: 14 }}>Prêt à démarrer ?</span>
          <h2 className="cta-t">Décrivez-nous <span className="tg">votre besoin</span></h2>
          <p className="cta-s">En 48h, nous vous proposons une première approche — sans engagement.</p>
          <div className="cta-btns">
            <Link to="/contact" className="btn-p"><span>Demander un devis</span></Link>
            <Link to="/realisations" className="btn-g"><span>Voir nos réalisations</span></Link>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
