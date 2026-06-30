import React, { useState } from 'react'
import { useInView } from '../hooks/useInView'

const faqs = [
  { q: 'How long does it take to build a website?', a: 'Most business websites are delivered within 7-14 days depending on the package and content readiness. Landing pages can be done in as little as 3-5 days.' },
  { q: 'Do I need to provide content and images?', a: 'You can provide your own content and photos, or we can help write copy and source professional stock imagery as part of your package.' },
  { q: 'Will my website show up on Google?', a: 'We build every site with SEO fundamentals — clean code, fast load times, structured data, and optimized headings — to give you the best foundation to rank.' },
  { q: 'Can I update the website myself after launch?', a: 'Yes. Business and Premium plans include CMS integration so you can edit text, images, and basic content without touching code.' },
  { q: 'What if I need changes after the website is live?', a: 'All plans include free revision rounds during development. After launch, our maintenance plans cover ongoing updates and support.' },
  { q: 'Do you offer hosting?', a: 'We don\'t host directly, but we guide you through choosing and setting up reliable, affordable hosting that fits your website\'s needs.' },
]

export default function FAQ() {
  const [ref, inView] = useInView()
  const [open, setOpen] = useState(0)

  return (
    <section className="section" id="faq" ref={ref}>
      <div className="container" style={{ maxWidth: '760px' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span className="eyebrow">FAQ</span>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Common <span className="grad-text">Questions</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {faqs.map((f, i) => (
            <div key={f.q} style={{
              background: '#111', border: '1px solid #1e1e1e', borderRadius: '14px', overflow: 'hidden',
              opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(16px)',
              transition: `all 0.4s ease ${i * 0.05}s`
            }}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                style={{ width: '100%', background: 'none', border: 'none', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left' }}
              >
                <span style={{ fontWeight: 600, fontSize: '15px', color: open === i ? '#3b82f6' : '#fff' }}>{f.q}</span>
                <span style={{ fontSize: '18px', color: '#666', transition: 'transform 0.3s', transform: open === i ? 'rotate(45deg)' : 'rotate(0)', flexShrink: 0, marginLeft: '16px' }}>+</span>
              </button>
              <div style={{
                maxHeight: open === i ? '200px' : '0px', overflow: 'hidden', transition: 'max-height 0.35s ease'
              }}>
                <p style={{ padding: '0 24px 20px', color: '#888', fontSize: '14px', lineHeight: 1.7 }}>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
