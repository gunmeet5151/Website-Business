import React from 'react'
import { useInView } from '../hooks/useInView'

const services = [
  { icon: '🖥️', title: 'Business Website', desc: 'Multi-page websites built to represent your brand professionally and rank locally.', color: '#3b82f6' },
  { icon: '🎯', title: 'Landing Pages', desc: 'High-converting single pages designed specifically to capture leads and drive sales.', color: '#8b5cf6' },
  { icon: '🔍', title: 'SEO Optimization', desc: 'On-page, technical, and local SEO to push you to the top of Google search results.', color: '#06b6d4' },
  { icon: '🔄', title: 'Website Redesign', desc: 'Transform your outdated website into a modern, fast, and conversion-ready platform.', color: '#f59e0b' },
  { icon: '🗺️', title: 'Google Business Profile', desc: 'Optimize your GBP to dominate local searches, get more calls, and build reviews.', color: '#10b981' },
  { icon: '⚡', title: 'Speed Optimization', desc: 'Technical performance tuning to hit 90+ Lighthouse scores and delight users.', color: '#ef4444' },
  { icon: '🤖', title: 'Business Automation', desc: 'Automated emails, booking systems, and workflows to save you 10+ hours a week.', color: '#8b5cf6' },
  { icon: '🛡️', title: 'Website Maintenance', desc: 'Monthly updates, backups, security patches, and content changes — handled.', color: '#3b82f6' },
]

export default function Services() {
  const [ref, inView] = useInView()

  return (
    <section className="section" id="services" ref={ref} style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="eyebrow">What We Do</span>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '16px' }}>
            Everything Your Business<br />
            <span className="grad-text">Needs to Win Online</span>
          </h2>
          <p style={{ color: '#777', maxWidth: '500px', margin: '0 auto', fontSize: '17px' }}>
            From building your first website to scaling your digital presence — we cover it all.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {services.map((s, i) => (
            <div key={s.title} style={{
              background: '#111', border: '1px solid #1e1e1e', borderRadius: '16px', padding: '32px',
              transition: 'all 0.3s ease', cursor: 'default',
              opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)',
              transitionDelay: `${i * 0.06}s`, transitionDuration: '0.5s', position: 'relative', overflow: 'hidden'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-8px)'
              e.currentTarget.style.borderColor = s.color + '40'
              e.currentTarget.style.boxShadow = `0 20px 40px ${s.color}15`
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.borderColor = '#1e1e1e'
              e.currentTarget.style.boxShadow = 'none'
            }}>
              <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: s.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginBottom: '20px' }}>{s.icon}</div>
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, fontSize: '18px', marginBottom: '10px' }}>{s.title}</h3>
              <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.65 }}>{s.desc}</p>
              <div style={{ position: 'absolute', top: '24px', right: '24px', color: '#333', fontSize: '20px' }}>→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
