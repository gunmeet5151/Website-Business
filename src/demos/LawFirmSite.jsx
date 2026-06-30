import React from 'react'

export default function LawFirmSite() {
  return (
    <div style={{ background: '#070912', color: '#c8d3e8', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '28px 64px', borderBottom: '1px solid #1a2138' }}>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: '18px', letterSpacing: '0.05em', color: '#fff' }}>MERIDIAN & PARTNERS</div>
        <div style={{ display: 'flex', gap: '36px', fontSize: '13px' }}>
          <span>Practice Areas</span><span>Attorneys</span><span>Results</span>
        </div>
        <button style={{ background: 'transparent', border: '1px solid #8b9dc3', color: '#8b9dc3', padding: '10px 24px', fontSize: '13px' }}>Consultation</button>
      </nav>

      {/* Hero - serious, restrained */}
      <section style={{ padding: '120px 64px', maxWidth: '800px' }}>
        <p style={{ letterSpacing: '0.2em', fontSize: '11px', color: '#8b9dc3', marginBottom: '24px' }}>EST. 1998 — CORPORATE & LITIGATION LAW</p>
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(34px,5vw,58px)', lineHeight: 1.25, color: '#fff', marginBottom: '32px' }}>
          Judgment Forged in Experience.
        </h1>
        <p style={{ fontSize: '16px', color: '#7a87a8', maxWidth: '520px', marginBottom: '40px', lineHeight: 1.8 }}>
          For over 25 years, Meridian & Partners has represented businesses and individuals in their most consequential legal matters.
        </p>
        <button style={{ background: '#8b9dc3', color: '#070912', border: 'none', padding: '14px 32px', fontWeight: 700, fontSize: '14px' }}>Request a Consultation</button>
      </section>

      {/* Practice areas - numbered list, content IS sequential by category weight */}
      <section style={{ padding: '0 64px 100px', maxWidth: '900px' }}>
        <h2 style={{ color: '#fff', fontFamily: 'Georgia, serif', fontSize: '28px', marginBottom: '40px' }}>Practice Areas</h2>
        {['Corporate & M&A', 'Litigation & Disputes', 'Intellectual Property', 'Real Estate Law', 'Employment Law'].map((p, i) => (
          <div key={p} style={{ display: 'flex', gap: '24px', padding: '24px 0', borderBottom: '1px solid #1a2138', alignItems: 'center' }}>
            <span style={{ fontFamily: 'Georgia, serif', fontSize: '20px', color: '#3d4a6e' }}>0{i+1}</span>
            <span style={{ fontSize: '17px', color: '#c8d3e8' }}>{p}</span>
            <span style={{ marginLeft: 'auto', color: '#3d4a6e' }}>→</span>
          </div>
        ))}
      </section>

      {/* Case results - stats */}
      <section style={{ background: '#0e1428', padding: '80px 64px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '32px', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          {[['$2.4B','Recovered for Clients'],['450+','Cases Won'],['25Y','Years of Practice'],['12','Senior Partners']].map(([n,l]) => (
            <div key={l}>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: '36px', color: '#fff' }}>{n}</div>
              <div style={{ fontSize: '12px', color: '#7a87a8', marginTop: '8px' }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Attorney profiles */}
      <section style={{ padding: '80px 64px', maxWidth: '900px', margin: '0 auto' }}>
        <h2 style={{ color: '#fff', fontFamily: 'Georgia, serif', fontSize: '28px', marginBottom: '40px' }}>Senior Attorneys</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '24px' }}>
          {['Vikram Singh, Senior Partner','Meera Desai, Litigation Head'].map(a => (
            <div key={a} style={{ borderTop: '2px solid #8b9dc3', paddingTop: '16px' }}>
              <div style={{ height: '160px', background: '#141b33', marginBottom: '16px' }} />
              <h4 style={{ color: '#fff', fontSize: '15px' }}>{a}</h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
