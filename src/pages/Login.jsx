import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../api/auth'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [status, setStatus] = useState('idle') // idle | loading | error
  const navigate = useNavigate()

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await login(form.email, form.password)
      // Once the Laravel backend + admin dashboard exist, redirect there:
      // navigate('/admin')
      navigate('/')
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <div className="page-fade auth-wrap">
      <div className="hero-blob hb-1" aria-hidden="true" style={{ position: 'absolute' }}></div>
      <div className="hero-blob hb-2" aria-hidden="true" style={{ position: 'absolute' }}></div>
      <div className="auth-card">
        <div className="auth-logo">
          <Link to="/"><img src="/images/logo.png" alt="ASSOMAR BUSINESS" /></Link>
        </div>
        <div className="auth-badge">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          Espace réservé à l'équipe
        </div>
        <h1 className="auth-t">Connexion administrateur</h1>
        <p className="auth-s">Gérez la boutique, les réalisations et le contenu du site.</p>

        {status === 'error' && <div className="form-error">Identifiants incorrects, ou backend non encore connecté.</div>}

        <form onSubmit={onSubmit}>
          <div className="f-group">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required value={form.email} onChange={onChange} placeholder="admin@assomarbusiness.com" />
          </div>
          <div className="f-group">
            <label htmlFor="password">Mot de passe</label>
            <input id="password" name="password" type="password" required value={form.password} onChange={onChange} placeholder="••••••••" />
          </div>
          <button type="submit" className="f-submit" disabled={status === 'loading'}>
            {status === 'loading' ? (<><span className="spin"></span><span>Connexion...</span></>) : <span>Se connecter</span>}
          </button>
        </form>

        <div className="auth-foot">
          <Link to="/">← Retour au site</Link>
        </div>
      </div>
    </div>
  )
}
