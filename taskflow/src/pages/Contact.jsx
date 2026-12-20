import { useState } from 'react'
import Icon from '../components/Icon.jsx'

const EMPTY = { name: '', email: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Name is required.'
  else if (v.name.trim().length < 2) e.name = 'Name must be at least 2 characters.'
  if (!v.email.trim()) e.email = 'Email is required.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.'
  if (!v.message.trim()) e.message = 'Message is required.'
  else if (v.message.trim().length < 10) e.message = 'Message must be at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
    if (sent) setSent(false)
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    // No backend: keep a copy of the message in localStorage.
    try {
      const old = JSON.parse(localStorage.getItem('taskflow.messages') || '[]')
      localStorage.setItem('taskflow.messages', JSON.stringify([...old, { ...values, sentAt: Date.now() }]))
    } catch { /* ignore */ }
    setSent(true)
    setValues(EMPTY)
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>Contact</h1>
        <p>Questions or feedback? Send us a message.</p>
      </div>

      <div className="contact-grid">
        <section className="card form-card">
          {sent && (
            <div className="alert alert-success" role="status">
              <Icon name="checkCircle" /><span>Thank you! Your message has been sent.</span>
            </div>
          )}
          <form className="form" onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={values.name} onChange={change} placeholder="Your name" className={errors.name ? 'invalid' : ''} aria-invalid={!!errors.name} />
              {errors.name && <p className="error">{errors.name}</p>}
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={values.email} onChange={change} placeholder="you@example.com" className={errors.email ? 'invalid' : ''} aria-invalid={!!errors.email} />
              {errors.email && <p className="error">{errors.email}</p>}
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" value={values.message} onChange={change} placeholder="How can we help?" className={errors.message ? 'invalid' : ''} aria-invalid={!!errors.message} />
              {errors.message && <p className="error">{errors.message}</p>}
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary"><Icon name="mail" size={16} /> Send Message</button>
            </div>
          </form>
        </section>

        <aside className="card contact-info">
          <h2>Get in touch</h2>
          <ul>
            <li><Icon name="mail" /> support@taskflow.example</li>
            <li><Icon name="phone" /> +92 300 0000000</li>
            <li><Icon name="pin" /> Rawalpindi, Pakistan</li>
          </ul>
          <p>We usually reply within one working day.</p>
        </aside>
      </div>
    </div>
  )
}
