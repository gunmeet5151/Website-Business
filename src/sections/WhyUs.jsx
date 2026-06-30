import React from 'react'
import { useInView } from '../hooks/useInView'

const features = [
  { icon: '⚡', title: 'Lightning Fast', desc: 'Sub-2s load times. Google rewards speed — so do your customers.' },
  { icon: '🎯', title: 'Conversion Focused', desc: 'Every element placed to guide visitors toward calling or booking.' },
  { icon: '📱', title: 'Mobile First', desc: '70% of traffic is mobile. We build for mobile, enhance for desktop.' },
  { icon: '🔍', title: 'SEO Ready', desc: 'Built-in structured data, optimized headings, and clean code from day one.' },
  { icon: '🚀', title: 'Fast Delivery', desc: 'First draft in 48 hours. Launch-ready in 7–14 days. No delays.' },
  { icon: '🔒', title: 'SSL Secure', desc: 'HTTPS, security headers, and regular updates to protect your brand.' },
  { icon: '✏️', title: 'Easy to Update', desc: 'CMS options available so you can update content without a developer.' },
  { icon: '🔮', title: 'Future Ready', desc: 'Scalable architecture that grows with your business.' },
]

export default function WhyUs() {
  const [ref, inView] = useInView()

  return (
    <section className="section" id="why-us" ref={ref}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="eyebrow">Why SOCHSMART</span>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '16px' }}>
            Built to Win Business,<br />
            <span className="grad-text">Not Just Look Good</span>
          </h2>
          <p style={{ color: '#777', maxWidth: '500px', margin: '0 auto', fontSize: '17px' }}>
            Every decision — design, code, copy — is made with one goal: more customers for you.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {features.map((f, i) => (
            <div key={f.title} className="glass" style={{
              padding: '28px', transition: 'transform 0.3s, border-color 0.3s, box-shadow 0.3s',
              opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)',
              transitionDelay: `${i * 0.05}s`, transitionDuration: '0.5s'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-6px)'
              e.currentTarget.style.borderColor = 'rgba(59,130,246,0.3)'
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(59,130,246,0.08)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
              e.currentTarget.style.boxShadow = 'none'
            }}>
              <div style={{ fontSize: '28px', marginBottom: '16px' }}>{f.icon}</div>
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, fontSize: '18px', marginBottom: '8px' }}>{f.title}</h3>
              <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
