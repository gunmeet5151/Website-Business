import React, { useState } from 'react'

export default function DentalSite() {
  const [tab, setTab] = useState(0)
  const treatments = ['General Checkup', 'Teeth Whitening', 'Root Canal', 'Braces & Aligners']
  const details = [
    'Comprehensive oral exams every 6 months to catch issues early.',
    'Professional whitening for a brighter smile in one visit.',
    'Pain-free root canal therapy using modern techniques.',
    'Invisible aligners and traditional braces for all ages.',
  ]

  return (
    <div style={{ background: '#ffffff', color: '#0a2540', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 48px', borderBottom: '1px solid #eef3f8' }}>
        <div style={{ fontWeight: 800, fontSize: '20px', color: '#0284c7' }}>SmilePerfect</div>
        <div style={{ display: 'flex', gap: '28px', fontSize: '14px' }}>
          <span>Treatments</span><span>Our Doctors</span><span>Insurance</span>
        </div>
        <button style={{ background: '#0284c7', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: '100px', fontSize: '13px', fontWeight: 600 }}>Book Appointment</button>
      </nav>

      {/* Hero - centered with rounded image */}
      <section style={{ textAlign: 'center', padding: '80px 48px 60px' }}>
        <h1 style={{ fontSize: 'clamp(32px,5vw,56px)', fontWeight: 800, lineHeight: 1.2, marginBottom: '20px' }}>A Healthier Smile<br />Starts Here</h1>
        <p style={{ color: '#5a7184', fontSize: '17px', maxWidth: '460px', margin: '0 auto 32px' }}>Modern dentistry with a gentle touch — comprehensive care for your entire family.</p>
        <button style={{ background: '#0284c7', color: '#fff', border: 'none', padding: '14px 32px', borderRadius: '100px', fontWeight: 700 }}>Schedule a Visit</button>
        <div style={{ marginTop: '56px', height: '280px', background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)', borderRadius: '32px', maxWidth: '900px', margin: '56px auto 0' }} />
      </section>

      {/* Treatments - tabbed interface */}
      <section style={{ padding: '80px 48px', maxWidth: '900px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 800, textAlign: 'center', marginBottom: '40px' }}>Our Treatments</h2>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '32px', flexWrap: 'wrap' }}>
          {treatments.map((t, i) => (
            <button key={t} onClick={() => setTab(i)} style={{
              padding: '10px 18px', borderRadius: '100px', fontSize: '13px', fontWeight: 600,
              background: tab === i ? '#0284c7' : '#f0f7ff', color: tab === i ? '#fff' : '#0284c7', border: 'none'
            }}>{t}</button>
          ))}
        </div>
        <div style={{ background: '#f7fbff', borderRadius: '16px', padding: '32px', textAlign: 'center' }}>
          <p style={{ color: '#5a7184', fontSize: '16px' }}>{details[tab]}</p>
        </div>
      </section>

      {/* Doctors */}
      <section style={{ background: '#f7fbff', padding: '80px 48px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 800, textAlign: 'center', marginBottom: '40px' }}>Meet Our Doctors</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '24px', maxWidth: '900px', margin: '0 auto' }}>
          {['Dr. Neha Kapoor, BDS','Dr. Aman Gupta, MDS'].map(d => (
            <div key={d} style={{ background: '#fff', borderRadius: '16px', padding: '24px', textAlign: 'center', boxShadow: '0 2px 12px rgba(2,132,199,0.08)' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#e0f2fe', margin: '0 auto 16px' }} />
              <h4 style={{ fontWeight: 700 }}>{d}</h4>
              <p style={{ color: '#888', fontSize: '13px' }}>General & Cosmetic Dentistry</p>
            </div>
          ))}
        </div>
      </section>

      {/* Insurance strip */}
      <section style={{ padding: '48px', textAlign: 'center' }}>
        <p style={{ color: '#5a7184', fontSize: '13px' }}>We accept all major dental insurance providers</p>
      </section>
    </div>
  )
}
