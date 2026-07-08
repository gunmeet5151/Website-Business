import React from 'react'

export default function Footer() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer style={{ borderTop: '1px solid #1a1a1a', padding: '64px 0 32px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '40px', marginBottom: '48px' }} className="footer-grid">
          <div>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '20px', marginBottom: '16px' }}>
              <span className="grad-text">Web</span>Loom
            </div>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.7, maxWidth: '280px' }}>
              We design fast, modern, SEO-ready websites that help businesses attract customers and grow online.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              {['Instagram', 'LinkedIn', 'Twitter'].map(s => (
                <a key={s} href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid #2a2a2a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: '#888' }}>{s[0]}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '16px', color: '#888' }}>Services</h4>
            {['Website Design', 'Landing Pages', 'SEO Optimization', 'Maintenance'].map(s => (
              <div key={s} style={{ marginBottom: '10px' }}>
                <button onClick={() => scrollTo('#services')} style={{ background: 'none', border: 'none', color: '#666', fontSize: '13px' }}>{s}</button>
              </div>
            ))}
          </div>

          <div>
            <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '16px', color: '#888' }}>Company</h4>
            {[['Gallery', '#gallery'], ['Process', '#process'], ['Pricing', '#pricing'], ['FAQ', '#faq']].map(([label, href]) => (
              <div key={label} style={{ marginBottom: '10px' }}>
                <button onClick={() => scrollTo(href)} style={{ background: 'none', border: 'none', color: '#666', fontSize: '13px' }}>{label}</button>
              </div>
            ))}
          </div>

          <div>
            <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '16px', color: '#888' }}>Contact</h4>
            <p style={{ color: '#666', fontSize: '13px', marginBottom: '10px' }}>webloom204@gmail.com</p>
            <p style={{ color: '#666', fontSize: '13px', marginBottom: '10px' }}>+91 81710 25151</p>
            <p style={{ color: '#666', fontSize: '13px' }}>+91 82184 10090</p>
            <p style={{ color: '#666', fontSize: '13px' }}>Dehradun, Uttarakhand, India</p>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ color: '#555', fontSize: '12px' }}>© {new Date().getFullYear()} WebLoom. All rights reserved.</p>
          <p style={{ color: '#555', fontSize: '12px' }}>Websites That Grow Businesses.</p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
