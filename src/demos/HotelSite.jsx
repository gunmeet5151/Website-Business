import React, { useState } from 'react'

export default function HotelSite() {
  const [checkin, setCheckin] = useState('')
  const [checkout, setCheckout] = useState('')

  return (
    <div style={{ background: '#0c0c0a', color: '#f5f0e0', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Full screen hero */}
      <section style={{ minHeight: '100vh', background: 'linear-gradient(180deg, rgba(12,12,10,0.2), rgba(12,12,10,0.9)), linear-gradient(135deg,#1a1810,#3a3220)', display: 'flex', flexDirection: 'column' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '32px 56px', alignItems: 'center' }}>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: '22px', letterSpacing: '0.1em' }}>RIVIERA</div>
          <div style={{ display: 'flex', gap: '32px', fontSize: '13px' }}>
            <span>Rooms</span><span>Amenities</span><span>Dining</span><span>Contact</span>
          </div>
        </nav>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: '40px' }}>
          <p style={{ letterSpacing: '0.3em', fontSize: '12px', color: '#b8a875', marginBottom: '20px' }}>BOUTIQUE HOTEL · GOA</p>
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(40px,7vw,90px)', marginBottom: '40px' }}>Riviera</h1>

          {/* Booking widget */}
          <div style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', borderRadius: '12px', padding: '20px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end', border: '1px solid rgba(184,168,117,0.3)' }}>
            <div>
              <label style={{ fontSize: '11px', color: '#b8a875', display: 'block', marginBottom: '6px' }}>CHECK IN</label>
              <input type="date" value={checkin} onChange={e => setCheckin(e.target.value)} style={{ background: 'transparent', border: 'none', borderBottom: '1px solid #b8a875', color: '#fff', padding: '6px 0', fontSize: '13px' }} />
            </div>
            <div>
              <label style={{ fontSize: '11px', color: '#b8a875', display: 'block', marginBottom: '6px' }}>CHECK OUT</label>
              <input type="date" value={checkout} onChange={e => setCheckout(e.target.value)} style={{ background: 'transparent', border: 'none', borderBottom: '1px solid #b8a875', color: '#fff', padding: '6px 0', fontSize: '13px' }} />
            </div>
            <button style={{ background: '#b8a875', color: '#0c0c0a', border: 'none', padding: '12px 28px', fontWeight: 700, fontSize: '13px', borderRadius: '6px' }}>Check Availability</button>
          </div>
        </div>
      </section>

      {/* Rooms gallery */}
      <section style={{ padding: '100px 56px' }}>
        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '36px', textAlign: 'center', marginBottom: '56px' }}>Rooms & Suites</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
          {[['Ocean Suite','₹18,000/night'],['Garden Villa','₹14,500/night'],['Presidential Suite','₹32,000/night']].map(([n,p]) => (
            <div key={n}>
              <div style={{ aspectRatio: '4/3', background: 'linear-gradient(135deg,#3a3220,#0c0c0a)', borderRadius: '8px', marginBottom: '16px' }} />
              <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '20px', marginBottom: '6px' }}>{n}</h3>
              <p style={{ color: '#b8a875' }}>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Amenities */}
      <section style={{ background: '#1a1810', padding: '80px 56px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '28px', marginBottom: '40px' }}>Amenities</h2>
        <div style={{ display: 'flex', gap: '48px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {['Infinity Pool','Private Beach','Spa & Wellness','Fine Dining'].map(a => (
            <span key={a} style={{ fontSize: '14px', color: '#e8d9a0' }}>{a}</span>
          ))}
        </div>
      </section>
    </div>
  )
}
