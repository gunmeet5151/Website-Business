import React from 'react'
import { useInView } from '../hooks/useInView'

const steps = [
  { n: '01', title: 'Discovery', desc: 'We learn your business, customers, and goals on a free strategy call.' },
  { n: '02', title: 'Planning', desc: 'Sitemap, content strategy, and conversion flow mapped out before design.' },
  { n: '03', title: 'UI Design', desc: 'Custom visual design tailored to your brand — no templates, ever.' },
  { n: '04', title: 'Development', desc: 'Pixel-perfect, fast, responsive build using modern frameworks.' },
  { n: '05', title: 'SEO', desc: 'On-page SEO, structured data, and speed optimization baked in.' },
  { n: '06', title: 'Testing', desc: 'Cross-device, cross-browser QA to catch every edge case.' },
  { n: '07', title: 'Launch', desc: 'Deployed live with monitoring and a smooth go-live checklist.' },
  { n: '08', title: 'Support', desc: 'Ongoing maintenance, updates, and growth support post-launch.' },
]

export default function Process() {
  const [ref, inView] = useInView()

  return (
    <section className="section" id="process" ref={ref} style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '72px' }}>
          <span className="eyebrow">How We Work</span>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700, letterSpacing: '-0.02em' }}>
            From Idea to <span className="grad-text">Live Website</span>
          </h2>
        </div>

        <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto' }}>
          {/* Vertical line */}
          <div style={{ position: 'absolute', left: '23px', top: '8px', bottom: '8px', width: '1px', background: 'linear-gradient(to bottom, #3b82f6, #8b5cf6, transparent)' }} className="timeline-line" />

          {steps.map((s, i) => (
            <div key={s.n} style={{
              display: 'flex', gap: '24px', marginBottom: i === steps.length - 1 ? 0 : '40px',
              opacity: inView ? 1 : 0, transform: inView ? 'translateX(0)' : 'translateX(-20px)',
              transition: `all 0.5s ease ${i * 0.08}s`
            }}>
              <div style={{
                flexShrink: 0, width: '48px', height: '48px', borderRadius: '50%',
                background: '#111', border: '1px solid #2a2a2a', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontFamily: 'Space Grotesk, sans-serif',
                fontWeight: 700, fontSize: '14px', color: '#3b82f6', position: 'relative', zIndex: 1
              }}>{s.n}</div>
              <div style={{ paddingTop: '8px' }}>
                <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, fontSize: '20px', marginBottom: '6px' }}>{s.title}</h3>
                <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.6, maxWidth: '480px' }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
