import React, { useState } from 'react'
import { useInView } from '../hooks/useInView'

export default function Contact() {
  const [ref, inView] = useInView()
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      // Replace YOUR_ACCESS_KEY with your Web3Forms access key: https://web3forms.com
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'YOUR_WEB3FORMS_ACCESS_KEY',
          subject: 'New Consultation Request — SOCHSMART',
          from_name: form.name,
          ...form,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', phone: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(59,130,246,0.08), rgba(139,92,246,0.06))',
          border: '1px solid rgba(139,92,246,0.2)', borderRadius: '28px', padding: 'clamp(32px, 6vw, 64px)',
          position: 'relative', overflow: 'hidden',
          opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)', transition: 'all 0.6s ease'
        }}>
          <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent 70%)', pointerEvents: 'none' }} />

          <div style={{ textAlign: 'center', marginBottom: '48px', position: 'relative' }}>
            <h2 className="display" style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '16px' }}>
              Let's Build Something <span className="grad-text">Incredible.</span>
            </h2>
            <p style={{ color: '#999', fontSize: '16px' }}>Tell us about your business — we'll get back within 24 hours.</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', position: 'relative' }} className="contact-form">
            <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name *" required
              style={inputStyle} />
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email Address *" required
              style={inputStyle} />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number"
              style={{ ...inputStyle, gridColumn: '1 / -1' }} />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your business and what you need *" required rows={4}
              style={{ ...inputStyle, gridColumn: '1 / -1', resize: 'vertical', fontFamily: 'inherit' }} />

            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '8px' }}>
              <button type="submit" className="btn-primary" style={{ minWidth: '220px', justifyContent: 'center' }} disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Book Free Consultation'}
              </button>
              <a href="#gallery" className="btn-ghost" style={{ minWidth: '220px', justifyContent: 'center' }}>Get Free Website Audit</a>
            </div>

            {status === 'success' && (
              <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#22c55e', fontSize: '14px', marginTop: '8px' }}>
                ✓ Thanks! We've received your message and will reach out within 24 hours.
              </p>
            )}
            {status === 'error' && (
              <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#ef4444', fontSize: '14px', marginTop: '8px' }}>
                Please fill in all required fields, or try again in a moment.
              </p>
            )}
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .contact-form { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

const inputStyle = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '12px',
  padding: '14px 18px',
  color: '#fff',
  fontSize: '14px',
  outline: 'none',
}
