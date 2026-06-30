import React from 'react'
import { useInView } from '../hooks/useInView'

const testimonials = [
  { name: 'Priya Sharma', role: 'Owner, Bloom Beauty Studio', quote: 'Our booking inquiries doubled within the first month. The website finally looks like the premium brand we actually are.', initials: 'PS' },
  { name: 'Rohan Mehta', role: 'Founder, FitCore Gym', quote: 'They understood exactly what a gym website needs — speed, energy, and a clear path to membership signups.', initials: 'RM' },
  { name: 'Dr. Anjali Rao', role: 'Director, CarePlus Diagnostics', quote: 'Patients now book appointments online instead of calling. The redesign paid for itself in two months.', initials: 'AR' },
  { name: 'Vikram Singh', role: 'Partner, Singh & Associates', quote: 'Professional, fast, and exactly on brand. Our case inquiries through the site have tripled.', initials: 'VS' },
]

export default function Testimonials() {
  const [ref, inView] = useInView()

  return (
    <section className="section" id="testimonials" ref={ref}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span className="eyebrow">Client Feedback</span>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700, letterSpacing: '-0.02em' }}>
            What Clients <span className="grad-text">Say</span>
          </h2>
        </div>
        <p style={{ textAlign: 'center', color: '#555', fontSize: '13px', marginBottom: '56px', fontStyle: 'italic' }}>
          Demonstration testimonials for illustrative purposes — not endorsements from real businesses.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {testimonials.map((t, i) => (
            <div key={t.name} className="glass" style={{
              padding: '32px', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.5s ease ${i * 0.08}s`
            }}>
              <div style={{ display: 'flex', gap: '2px', marginBottom: '16px' }}>
                {[...Array(5)].map((_, j) => <span key={j} style={{ color: '#f59e0b', fontSize: '14px' }}>★</span>)}
              </div>
              <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#ccc', marginBottom: '24px' }}>"{t.quote}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 700 }}>{t.initials}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '14px' }}>{t.name}</div>
                  <div style={{ color: '#666', fontSize: '12px' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
