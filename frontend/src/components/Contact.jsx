import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import './Contact.css'

const inquiryTypes = [
  'Hotel / Restaurant',
  'Events & Catering',
  'Private Client',
  'Corporate Gifting',
  'Wholesale / Trade',
  'Other',
]

export default function Contact() {
  const ref = useReveal(0.1)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    type: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    // TODO: Connect to Django API endpoint: POST /api/inquiries/
    await new Promise((r) => setTimeout(r, 1200))
    setSending(false)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="container">
        <div className="contact__layout">
          <div className="contact__left">
            <div className="reveal">
              <span className="section-label">Get in Touch</span>
            </div>
            <h2 className="contact__title reveal reveal-delay-1">
              Elevate Your
              <br />
              <em>Experience.</em>
            </h2>
            <p className="contact__body reveal reveal-delay-2">
              Whether you manage a fine dining establishment, curate private events,
              or simply demand the finest for your home bar — we would love to hear from you.
            </p>

            <div className="contact__info reveal reveal-delay-3">
              <div className="contact__info-row">
                <span className="contact__info-label">Location</span>
                <span className="contact__info-value">Riyadh, Saudi Arabia</span>
              </div>
              <div className="contact__info-row">
                <span className="contact__info-label">Email</span>
                <a href="mailto:hello@nanuice.sa" className="contact__info-value contact__info-link">
                  hello@nanuice.sa
                </a>
              </div>
              <div className="contact__info-row">
                <span className="contact__info-label">Phone</span>
                <a href="tel:+966" className="contact__info-value contact__info-link">
                  +966 — Available upon inquiry
                </a>
              </div>
            </div>

            {/* Decorative ice crystal */}
            <div className="contact__decoration reveal reveal-delay-4">
              <svg viewBox="0 0 200 200" fill="none">
                <defs>
                  <radialGradient id="deco" cx="40%" cy="35%">
                    <stop offset="0%" stopColor="white" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#C8E6F5" stopOpacity="0.1" />
                  </radialGradient>
                </defs>
                <circle cx="100" cy="100" r="80" fill="url(#deco)" />
                <circle cx="100" cy="100" r="80" stroke="rgba(200,230,245,0.15)" strokeWidth="0.5" fill="none" />
                <circle cx="100" cy="100" r="55" stroke="rgba(200,230,245,0.08)" strokeWidth="0.5" fill="none" />
                <line x1="100" y1="20" x2="100" y2="180" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                <line x1="20" y1="100" x2="180" y2="100" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                <ellipse cx="72" cy="68" rx="18" ry="10" fill="white" opacity="0.3" transform="rotate(-25 72 68)" />
              </svg>
            </div>
          </div>

          <div className="contact__right reveal reveal-delay-2">
            {submitted ? (
              <div className="contact__success">
                <div className="contact__success-icon">
                  <svg viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="20" stroke="var(--color-ice)" strokeWidth="0.8" />
                    <path d="M14 24 L21 31 L34 17" stroke="var(--color-ice)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>Thank you.</h3>
                <p>We have received your inquiry and will be in touch within 24 hours.</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="phone">Phone (optional)</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      placeholder="+966 5X XXX XXXX"
                    />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="type">Inquiry Type</label>
                    <select
                      id="type"
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>Select type…</option>
                      {inquiryTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="contact__field contact__field--full">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us about your requirements…"
                  />
                </div>

                <button
                  type="submit"
                  className={`contact__submit ${sending ? 'contact__submit--sending' : ''}`}
                  disabled={sending}
                >
                  {sending ? (
                    <>
                      <span className="contact__spinner" />
                      Sending…
                    </>
                  ) : (
                    'Send Inquiry'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
