import React from 'react'
import { useInView } from '../hooks/useInView'

const plans = [
  { name: 'Starter', price: '₹9,999', delivery: '3–5 Business Days', features: ['1 Landing Page', 'Responsive Design', 'Contact Form', 'WhatsApp Integration', 'Basic SEO', 'Google Maps', '2 Revisions'], cta: 'Get Started' },
  { name: 'Business', price: '₹17,999', delivery: '7–10 Business Days', features: ['Up to 5 Pages', 'Custom Design', 'Contact Form', 'WhatsApp Integration', 'Basic SEO', 'Speed Optimization', 'Google Analytics', '3 Revisions', '1 Month Support'], cta: 'Most Popular', featured: true },
  { name: 'Premium', price: '₹34,999', delivery: '10–15 Business Days', features: ['Up to 10 Pages', 'Premium UI/UX', 'CMS/Blog', 'Booking System', 'Advanced SEO', 'Animations', 'API Integrations', '3 Months Support'], cta: 'Go Premium' },
  { name: 'Enterprise', price: 'Custom', delivery: 'Custom Timeline', features: ['10+ Pages', 'Custom Features', 'Payment Gateway', 'Admin Dashboard', 'AI Integrations', 'Ongoing Maintenance', 'Dedicated Support'], cta: 'Contact Sales' },
]

export default function Pricing() {
  const [ref, inView] = useInView()
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="section" id="pricing" ref={ref} style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="eyebrow">Pricing</span>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '16px' }}>
            Simple, <span className="grad-text">Transparent</span> Pricing
          </h2>
          <p style={{ color: '#777', fontSize: '17px' }}>No hidden fees. No surprises. Pick what fits your business.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', alignItems: 'stretch' }}>
          {plans.map((p, i) => (
            <div key={p.name} style={{
              background: p.featured ? 'linear-gradient(180deg, rgba(59,130,246,0.08), rgba(139,92,246,0.04))' : '#111',
              border: p.featured ? '1px solid rgba(59,130,246,0.4)' : '1px solid #1e1e1e',
              borderRadius: '20px', padding: '32px', position: 'relative', transition: 'all 0.3s ease',
              opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)',
              transitionDelay: `${i * 0.08}s`, display: 'flex', flexDirection: 'column'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              {p.featured && (
                <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', padding: '4px 16px', borderRadius: '100px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.05em' }}>POPULAR</div>
              )}
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, fontSize: '18px', marginBottom: '8px', color: '#999' }}>{p.name}</h3>
              <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '32px', fontWeight: 700, marginBottom: '4px' }}>{p.price}</div>
              <div style={{ fontSize: '12px', color: '#555', marginBottom: '24px' }}>Delivery: {p.delivery}</div>
              <ul style={{ listStyle: 'none', marginBottom: '28px', flex: 1 }}>
                {p.features.map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: '#aaa', marginBottom: '12px' }}>
                    <span style={{ color: '#3b82f6', flexShrink: 0 }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <button
                className={p.featured ? 'btn-primary' : 'btn-ghost'}
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => scrollTo('#contact')}
              >{p.cta}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
