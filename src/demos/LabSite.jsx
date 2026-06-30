import React from 'react'

export default function LabSite() {
  return (
    <div style={{ background: '#fff', color: '#0d1b2a', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Top info bar */}
      <div style={{ background: '#0066cc', color: '#fff', padding: '8px 24px', fontSize: '12px', display: 'flex', justifyContent: 'center', gap: '24px' }}>
        <span>📞 1800-123-4567</span><span>🕐 Open 6 AM – 9 PM</span><span>📍 12 Locations</span>
      </div>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 48px', borderBottom: '1px solid #e0e8f0' }}>
        <div style={{ fontWeight: 800, fontSize: '20px', color: '#0066cc' }}>LifePath <span style={{ fontWeight: 400, color: '#666' }}>Diagnostics</span></div>
        <div style={{ display: 'flex', gap: '28px', fontSize: '14px', color: '#333' }}>
          <span>Test Packages</span><span>Doctors</span><span>Reports</span><span>Locations</span>
        </div>
        <button style={{ background: '#0066cc', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: '6px', fontSize: '13px', fontWeight: 600 }}>Book Test</button>
      </nav>

      {/* Hero - split layout */}
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '70vh', alignItems: 'center' }} className="lab-hero">
        <div style={{ padding: '48px' }}>
          <span style={{ background: '#e8f4ff', color: '#0066cc', padding: '6px 14px', borderRadius: '100px', fontSize: '12px', fontWeight: 600 }}>NABL Accredited Lab</span>
          <h1 style={{ fontSize: 'clamp(32px,4vw,48px)', fontWeight: 800, lineHeight: 1.2, margin: '24px 0' }}>Accurate Results.<br />Trusted Care.</h1>
          <p style={{ color: '#666', fontSize: '16px', marginBottom: '32px', maxWidth: '420px' }}>Home sample collection, fast reports, and certified pathologists — all from one trusted lab network.</p>
          <div style={{ display: 'flex', gap: '14px' }}>
            <button style={{ background: '#0066cc', color: '#fff', border: 'none', padding: '14px 28px', borderRadius: '8px', fontWeight: 600 }}>Book a Test</button>
            <button style={{ background: '#fff', color: '#0066cc', border: '1px solid #0066cc', padding: '14px 28px', borderRadius: '8px', fontWeight: 600 }}>View Reports</button>
          </div>
        </div>
        <div style={{ background: 'linear-gradient(135deg,#0066cc,#003d7a)', height: '100%', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', fontWeight: 800 }}>2M+</div>
            <div style={{ fontSize: '14px', opacity: 0.8 }}>Tests Conducted Annually</div>
          </div>
        </div>
      </section>

      {/* Health packages - table style */}
      <section style={{ padding: '80px 48px', background: '#f7faff' }}>
        <h2 style={{ fontSize: '32px', fontWeight: 800, textAlign: 'center', marginBottom: '48px' }}>Popular Health Packages</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '20px', maxWidth: '1000px', margin: '0 auto' }}>
          {[['Full Body Checkup','72 Parameters','₹1,499'],['Diabetes Screening','12 Parameters','₹499'],['Thyroid Profile','5 Parameters','₹399']].map(([n,p,price]) => (
            <div key={n} style={{ background: '#fff', border: '1px solid #e0e8f0', borderRadius: '12px', padding: '28px' }}>
              <h3 style={{ fontWeight: 700, marginBottom: '8px' }}>{n}</h3>
              <p style={{ color: '#888', fontSize: '13px', marginBottom: '16px' }}>{p}</p>
              <div style={{ fontSize: '24px', fontWeight: 800, color: '#0066cc', marginBottom: '16px' }}>{price}</div>
              <button style={{ width: '100%', background: '#0066cc', color: '#fff', border: 'none', padding: '10px', borderRadius: '6px', fontWeight: 600 }}>Book Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* Doctor profiles */}
      <section style={{ padding: '80px 48px', maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '40px' }}>Our Pathologists</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '24px' }}>
          {['Dr. Anjali Rao, MD','Dr. Suresh Iyer, MD','Dr. Kavita Nair, MD'].map(d => (
            <div key={d} style={{ textAlign: 'center' }}>
              <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: '#e8f4ff', margin: '0 auto 16px' }} />
              <h4 style={{ fontWeight: 700, fontSize: '14px' }}>{d}</h4>
              <p style={{ color: '#888', fontSize: '12px' }}>Pathologist</p>
            </div>
          ))}
        </div>
      </section>
      <style>{`@media (max-width:768px){ .lab-hero{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  )
}
