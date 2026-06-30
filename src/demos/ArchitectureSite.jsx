import React from 'react'

export default function ArchitectureSite() {
  return (
    <div style={{ background: '#f2f0ee', color: '#1a1a1a', fontFamily: "'Space Grotesk', sans-serif" }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '32px 56px' }}>
        <div style={{ fontWeight: 700, fontSize: '16px', letterSpacing: '0.05em' }}>FORMA STUDIO</div>
        <div style={{ display: 'flex', gap: '40px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <span>Projects</span><span>Studio</span><span>Press</span><span>Contact</span>
        </div>
      </nav>

      {/* Hero - massive type, no imagery */}
      <section style={{ padding: '60px 56px 100px' }}>
        <h1 style={{ fontSize: 'clamp(48px,9vw,140px)', fontWeight: 700, lineHeight: 0.95, letterSpacing: '-0.03em' }}>
          SPACE.<br />FORM.<br />LIGHT.
        </h1>
      </section>

      {/* Full-bleed project grid, asymmetric */}
      <section style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '4px', padding: '0 4px' }} className="arch-grid">
        <div style={{ aspectRatio: '4/3', background: 'linear-gradient(135deg,#222,#555)' }} />
        <div style={{ aspectRatio: '4/3', background: 'linear-gradient(135deg,#444,#888)' }} />
      </section>
      <section style={{ padding: '4px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px' }} className="arch-grid3">
        {['#111','#666','#999'].map((c,i) => <div key={i} style={{ aspectRatio: '1', background: c }} />)}
      </section>

      {/* Project list with names */}
      <section style={{ padding: '100px 56px', maxWidth: '900px' }}>
        <p style={{ fontSize: '12px', letterSpacing: '0.15em', color: '#888', marginBottom: '40px' }}>SELECTED WORK</p>
        {[['Meridian House','Residential, 2024'],['The Glass Pavilion','Cultural, 2023'],['Northbank Offices','Commercial, 2023'],['Stillwater Retreat','Residential, 2022']].map(([n,t]) => (
          <div key={n} style={{ display: 'flex', justifyContent: 'space-between', padding: '24px 0', borderBottom: '1px solid #ccc' }}>
            <span style={{ fontSize: '22px', fontWeight: 500 }}>{n}</span>
            <span style={{ fontSize: '13px', color: '#888', alignSelf: 'center' }}>{t}</span>
          </div>
        ))}
      </section>

      {/* Studio philosophy */}
      <section style={{ background: '#1a1a1a', color: '#f2f0ee', padding: '100px 56px', textAlign: 'center' }}>
        <p style={{ fontSize: 'clamp(20px,3vw,32px)', maxWidth: '700px', margin: '0 auto', lineHeight: 1.5 }}>
          "We design buildings that respond to light, climate, and the quiet rhythms of how people actually live."
        </p>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .arch-grid { grid-template-columns: 1fr !important; }
          .arch-grid3 { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  )
}
