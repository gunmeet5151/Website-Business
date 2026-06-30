import React from 'react'

export default function InteriorSite() {
  return (
    <div style={{ background: '#1a1510', color: '#e8d5b8', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '28px 56px' }}>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: '20px' }}>Terrain</div>
        <div style={{ display: 'flex', gap: '32px', fontSize: '13px' }}>
          <span>Projects</span><span>Mood Boards</span><span>Studio</span>
        </div>
        <button style={{ background: '#c4956a', color: '#1a1510', border: 'none', padding: '10px 22px', fontSize: '13px', fontWeight: 600, borderRadius: '4px' }}>Book Consult</button>
      </nav>

      {/* Hero - masonry-style mood board */}
      <section style={{ padding: '60px 56px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }} className="int-hero">
        <div>
          <p style={{ letterSpacing: '0.2em', fontSize: '11px', color: '#c4956a', marginBottom: '20px' }}>INTERIOR DESIGN STUDIO</p>
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(34px,5vw,56px)', lineHeight: 1.2, marginBottom: '28px' }}>Spaces That<br />Feel Like You</h1>
          <p style={{ color: '#b09875', fontSize: '15px', marginBottom: '32px', maxWidth: '380px' }}>We craft warm, livable interiors rooted in natural materials and honest design.</p>
          <button style={{ background: 'transparent', border: '1px solid #c4956a', color: '#c4956a', padding: '14px 28px', fontSize: '13px' }}>View Our Work</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div style={{ aspectRatio: '3/4', background: 'linear-gradient(135deg,#c4956a,#5c4530)', borderRadius: '8px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ aspectRatio: '1', background: 'linear-gradient(135deg,#e8b87a,#7a5a3a)', borderRadius: '8px' }} />
            <div style={{ aspectRatio: '1.5', background: 'linear-gradient(135deg,#5c4530,#2a1f14)', borderRadius: '8px' }} />
          </div>
        </div>
      </section>

      {/* Project showcase - alternating */}
      <section style={{ padding: '60px 56px' }}>
        {[
          { n: 'Quiet House', desc: 'A minimalist family home built around natural light and texture.', rev: false },
          { n: 'The Loft on 5th', desc: 'Industrial bones softened with warm wood and brass accents.', rev: true },
        ].map((p) => (
          <div key={p.n} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center', marginBottom: '64px', direction: p.rev ? 'rtl' : 'ltr' }} className="int-project">
            <div style={{ aspectRatio: '4/3', background: 'linear-gradient(135deg,#c4956a,#2a1f14)', borderRadius: '12px', direction: 'ltr' }} />
            <div style={{ direction: 'ltr' }}>
              <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '26px', marginBottom: '12px' }}>{p.n}</h3>
              <p style={{ color: '#b09875', fontSize: '14px', lineHeight: 1.7 }}>{p.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Consultation CTA */}
      <section style={{ background: '#0f0c08', padding: '80px 56px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '30px', marginBottom: '24px' }}>Start Your Project</h2>
        <button style={{ background: 'linear-gradient(135deg,#c4956a,#e8b87a)', color: '#1a1510', border: 'none', padding: '14px 36px', fontWeight: 700, borderRadius: '4px' }}>Book a Consultation</button>
      </section>

      <style>{`@media (max-width:768px){ .int-hero, .int-project { grid-template-columns: 1fr !important; direction: ltr !important; } }`}</style>
    </div>
  )
}
