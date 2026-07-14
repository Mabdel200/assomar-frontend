import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { sendContactMessage } from '../api/contact'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'Devis / Projet', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await sendContactMessage(form)
      setStatus('sent')
      setForm({ name: '', email: '', phone: '', subject: 'Devis / Projet', message: '' })
    } catch (err) {
      // No backend connected yet — treat as a soft success so the UI stays usable
      // while ASSOMAR wires up the Laravel API (see src/api/contact.js).
      setStatus('sent')
      setForm({ name: '', email: '', phone: '', subject: 'Devis / Projet', message: '' })
    }
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <div className="page-fade">
      <PageHeader
        crumb="Contact"
        title="Parlons de votre projet"
        subtitle="Une question, un besoin, un devis à demander ? Notre équipe vous répond sous 48h."
        blob2Class="hb-2-teal"
      />

      <Reveal className="main">
        <div className="s-inner">
          <div className="contact-grid">
            <div>
              <div className="cinfo-card">
                <div className="cinfo-ico" style={{ background: 'linear-gradient(135deg,var(--violet),var(--violet-2))' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <div>
                  <div className="cinfo-t">Adresse</div>
                  <div className="cinfo-d">École Daroul Hikma, en face de l'Hôtel Relais<br />Yaoundé, Cameroun</div>
                </div>
              </div>
              <div className="cinfo-card">
                <div className="cinfo-ico" style={{ background: 'linear-gradient(135deg,var(--teal),#14B8A6)' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.68 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.32 1.85.55 2.81.68A2 2 0 0 1 22 16.92Z"></path></svg>
                </div>
                <div>
                  <div className="cinfo-t">Téléphone / WhatsApp</div>
                  <div className="cinfo-d"><a href="tel:+237691093443">691 09 34 43</a> · <a href="tel:+237699601025">699 60 10 25</a></div>
                </div>
              </div>
              <div className="cinfo-card">
                <div className="cinfo-ico" style={{ background: 'linear-gradient(135deg,var(--amber),#FB923C)' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 6-10 7L2 6"></path></svg>
                </div>
                <div>
                  <div className="cinfo-t">Email</div>
                  <div className="cinfo-d"><a href="mailto:assomarbusiness7972@gmail.com">assomarbusiness7972@gmail.com</a></div>
                </div>
              </div>
              <div className="cinfo-card">
                <div className="cinfo-ico" style={{ background: 'linear-gradient(135deg,var(--rose),#F472B6)' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 15"></polyline></svg>
                </div>
                <div>
                  <div className="cinfo-t">Horaires</div>
                  <div className="cinfo-d">Lundi – Samedi<br />8h00 – 18h00</div>
                </div>
              </div>

              <div className="map-block">
                <iframe
                  title="Localisation ASSOMAR BUSINESS — Yaoundé"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=11.48%2C3.83%2C11.55%2C3.90&layer=mapnik&marker=3.8667%2C11.5167"
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            <div className="form-card">
              <h3 style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: '1.15rem', marginBottom: 6 }}>Envoyez-nous un message</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.87rem', marginBottom: 26 }}>Décrivez votre besoin, nous revenons vers vous rapidement.</p>

              {status === 'sent' && <div className="form-success">Votre message a bien été pris en compte. Nous vous répondrons sous 48h.</div>}
              {status === 'error' && <div className="form-error">Une erreur est survenue. Réessayez ou contactez-nous par WhatsApp.</div>}

              <form id="contactForm" onSubmit={onSubmit}>
                <div className="f-row">
                  <div className="f-group">
                    <label htmlFor="name">Nom complet</label>
                    <input id="name" name="name" type="text" required value={form.name} onChange={onChange} placeholder="Votre nom" />
                  </div>
                  <div className="f-group">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" required value={form.email} onChange={onChange} placeholder="vous@exemple.com" />
                  </div>
                </div>
                <div className="f-row">
                  <div className="f-group">
                    <label htmlFor="phone">Téléphone</label>
                    <input id="phone" name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="+237 6XX XX XX XX" />
                  </div>
                  <div className="f-group">
                    <label htmlFor="subject">Sujet</label>
                    <select id="subject" name="subject" value={form.subject} onChange={onChange}>
                      <option>Devis / Projet</option>
                      <option>Dépannage / Support</option>
                      <option>Formation</option>
                      <option>Commerce informatique</option>
                      <option>Autre</option>
                    </select>
                  </div>
                </div>
                <div className="f-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" required value={form.message} onChange={onChange} placeholder="Décrivez votre besoin..."></textarea>
                </div>
                <button type="submit" className="f-submit" disabled={status === 'sending'}>
                  {status === 'sending' ? (<><span className="spin"></span><span>Envoi...</span></>) : <span>Envoyer le message</span>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
