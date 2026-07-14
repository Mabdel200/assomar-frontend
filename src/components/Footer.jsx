import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer>
      <div className="ft-inner">
        <div className="ft-top">
          <div>
            <img src="/images/logo-white.png" alt="Logo ASSOMAR BUSINESS" width="250" />
            <p className="ft-p">Des solutions numériques fiables, innovantes et accessibles — au service des entreprises, institutions et particuliers d'Afrique.</p>
            <div className="ft-social">
              <a href="#" className="ft-soc-btn" aria-label="Facebook">f</a>
              <a href="#" className="ft-soc-btn" aria-label="TikTok">♪</a>
              <a href="https://wa.me/237691093443" className="ft-soc-btn" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">💬</a>
            </div>
          </div>
          <div>
            <div className="ft-col-t">Services</div>
            <ul className="ft-links">
              <li><Link to="/services">Développement Web & Mobile</Link></li>
              <li><Link to="/boutique">Commerce Informatique</Link></li>
              <li><Link to="/services">Dépannage & Maintenance</Link></li>
              <li><Link to="/services">Formation Professionnelle</Link></li>
              <li><Link to="/services">Réseaux & Infrastructure</Link></li>
              <li><Link to="/services">Conseil Digital</Link></li>
            </ul>
          </div>
          <div>
            <div className="ft-col-t">Entreprise</div>
            <ul className="ft-links">
              <li><Link to="/a-propos">À Propos</Link></li>
              <li><Link to="/a-propos">Notre Vision</Link></li>
              <li><Link to="/a-propos">Nos Valeurs</Link></li>
              <li><Link to="/a-propos#secteurs">Secteurs servis</Link></li>
            </ul>
          </div>
          <div>
            <div className="ft-col-t">Contact</div>
            <ul className="ft-links">
              <li><a href="mailto:assomarbusiness7972@gmail.com">assomarbusiness7972@gmail.com</a></li>
              <li><a href="https://wa.me/237691093443">691 09 34 43<br/>699 60 10 25<br/> 679 72 14 21</a></li>
              <li><Link to="/contact">Garoua, Cameroun</Link></li>
              <li><Link to="/contact">Lun–Sam</Link></li>
            </ul>
          </div>
        </div>
        <div className="ft-bot">
          <span className="ft-copy">© {new Date().getFullYear()} ASSOMAR BUSINESS SARL. Tous droits réservés.</span>
          <div className="ft-badge">IT SERVICES · COMMERCE · TROUBLESHOOTING · TRAINING</div>
        </div>
      </div>
    </footer>
  )
}
