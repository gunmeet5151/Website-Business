import React, { useState } from 'react'
import { useInView } from '../hooks/useInView'

export default function Contact() {
  const [ref, inView] = useInView()
  
  // WhatsApp Form State
  const [whatsappForm, setWhatsappForm] = useState({ name: '', phone: '', email: '', description: '' })
  const [whatsappError, setWhatsappError] = useState('')
  
  // Website Audit Form State
  const [auditForm, setAuditForm] = useState({ name: '', email: '', website: '' })
  const [auditError, setAuditError] = useState('')

  const handleWhatsappChange = (e) => {
    setWhatsappForm({ ...whatsappForm, [e.target.name]: e.target.value })
    setWhatsappError('')
  }

  const handleAuditChange = (e) => {
    setAuditForm({ ...auditForm, [e.target.name]: e.target.value })
    setAuditError('')
  }

  const handleWhatsappSubmit = (e) => {
    e.preventDefault()
    if (!whatsappForm.name || !whatsappForm.phone || !whatsappForm.email || !whatsappForm.description) {
      setWhatsappError('Please fill in all fields')
      return
    }

    // Generate WhatsApp message
    const message = `Hi PixelForge Studios! 👋\n\nName: ${whatsappForm.name}\n\nPhone: ${whatsappForm.phone}\n\nEmail: ${whatsappForm.email}\n\nProject Details:\n${whatsappForm.description}\n\nI'd like to discuss my project with you.`
    
    // WhatsApp number with country code for India
    const whatsappNumber = '918218410090'
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    
    window.open(whatsappURL, '_blank')
    setWhatsappForm({ name: '', phone: '', email: '', description: '' })
  }

  const handleAuditSubmit = (e) => {
    e.preventDefault()
    if (!auditForm.name || !auditForm.email || !auditForm.website) {
      setAuditError('Please fill in all fields')
      return
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(auditForm.email)) {
      setAuditError('Please enter a valid email address')
      return
    }

    // Validate website URL
    const urlRegex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+(\/.*)?$/
    if (!urlRegex.test(auditForm.website)) {
      setAuditError('Please enter a valid website URL')
      return
    }

    // Generate email body
    const emailBody = `Hi WebLoom Team,\n\nI'd like to request a Website Review.\n\nName:\n${auditForm.name}\n\nEmail:\n${auditForm.email}\n\nWebsite:\n${auditForm.website}\n\nPlease review my website and share your recommendations for improving its design, performance, SEO, mobile responsiveness, and user experience.\n\nThank you!`
    
    const mailtoLink = `mailto:webloom204@gmail.com?subject=${encodeURIComponent('Website Review Request')}&body=${encodeURIComponent(emailBody)}`
    
    window.location.href = mailtoLink
    setAuditForm({ name: '', email: '', website: '' })
  }

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'start',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(24px)',
          transition: 'all 0.6s ease'
        }}>
          {/* WhatsApp Section */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(59,130,246,0.08), rgba(139,92,246,0.06))',
            border: '1px solid rgba(139,92,246,0.2)',
            borderRadius: '28px',
            padding: 'clamp(32px, 6vw, 48px)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent 70%)', pointerEvents: 'none' }} />
            
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h3 style={{ fontSize: 'clamp(24px, 4vw, 28px)', fontWeight: 700, marginBottom: '24px' }}>
                Start Your Project
              </h3>

              <form onSubmit={handleWhatsappSubmit} style={{ display: 'grid', gap: '16px' }}>
                <input
                  name="name"
                  value={whatsappForm.name}
                  onChange={handleWhatsappChange}
                  placeholder="Full Name *"
                  required
                  style={inputStyle}
                />
                <input
                  name="phone"
                  value={whatsappForm.phone}
                  onChange={handleWhatsappChange}
                  placeholder="Phone Number *"
                  required
                  style={inputStyle}
                />
                <input
                  name="email"
                  type="email"
                  value={whatsappForm.email}
                  onChange={handleWhatsappChange}
                  placeholder="Email Address *"
                  required
                  style={inputStyle}
                />
                <textarea
                  name="description"
                  value={whatsappForm.description}
                  onChange={handleWhatsappChange}
                  placeholder="Project Description *"
                  required
                  rows={4}
                  style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
                />

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
                  Chat on WhatsApp
                </button>

                {whatsappError && (
                  <p style={{ textAlign: 'center', color: '#ef4444', fontSize: '14px', marginTop: '8px' }}>
                    {whatsappError}
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Website Review Section */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(59,130,246,0.08), rgba(139,92,246,0.06))',
            border: '1px solid rgba(139,92,246,0.2)',
            borderRadius: '28px',
            padding: 'clamp(32px, 6vw, 48px)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent 70%)', pointerEvents: 'none' }} />
            
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h3 style={{ fontSize: 'clamp(24px, 4vw, 28px)', fontWeight: 700, marginBottom: '8px' }}>
                Get Your Website Reviewed
              </h3>
              <p style={{ color: '#3b82f6', fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>
                Only ₹49
              </p>
              <p style={{ color: '#999', fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>
                Already have a website?
              </p>
              <p style={{ color: '#777', fontSize: '13px', marginBottom: '24px', lineHeight: 1.5 }}>
                We'll review your website and share easy-to-understand suggestions to improve its design, speed, SEO, mobile experience, and overall performance.
              </p>

              <form onSubmit={handleAuditSubmit} style={{ display: 'grid', gap: '16px' }}>
                <input
                  name="name"
                  value={auditForm.name}
                  onChange={handleAuditChange}
                  placeholder="Full Name *"
                  required
                  style={inputStyle}
                />
                <input
                  name="email"
                  type="email"
                  value={auditForm.email}
                  onChange={handleAuditChange}
                  placeholder="Email Address *"
                  required
                  style={inputStyle}
                />
                <input
                  name="website"
                  value={auditForm.website}
                  onChange={handleAuditChange}
                  placeholder="Website URL *"
                  required
                  style={inputStyle}
                />

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
                  Get My Website Review
                </button>

                {auditError && (
                  <p style={{ textAlign: 'center', color: '#ef4444', fontSize: '14px', marginTop: '8px' }}>
                    {auditError}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-section {
            grid-template-columns: 1fr !important;
          }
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
