import React from 'react'

export default function CafeSite() {
  return (
    <div style={{ background: '#f5e6c8', color: '#2e1c0a', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 48px' }}>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: '24px', fontWeight: 700 }}>Ember & Grain</div>
        <div style={{ display: 'flex', gap: '28px', fontSize: '14px' }}>
          <span>Menu</span><span>Order Online</span><span>Reserve</span>
        </div>
      </nav>

      {/* Hero with menu peek */}
      <section style={{ padding: '60px 48px 100px', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '48px', alignItems: 'center' }} className="cafe-hero">
        <div>
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(36px,5vw,64px)', lineHeight: 1.15, marginBottom: '24px' }}>Coffee, Crafted<br />With Care.</h1>
          <p style={{ fontSize: '16px', color: '#5c4326', marginBottom: '32px', maxWidth: '420px' }}>Locally roasted beans, fresh pastries, and a space to slow down. Open daily from 7 AM.</p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <button style={{ background: '#c17f3a', color: '#fff', border: 'none', padding: '14px 28px', borderRadius: '100px', fontWeight: 700 }}>Order Online</button>
            <button style={{ background: 'transparent', border: '2px solid #c17f3a', color: '#c17f3a', padding: '14px 28px', borderRadius: '100px', fontWeight: 700 }}>Reserve a Table</button>
          </div>
        </div>
        <div style={{ background: 'linear-gradient(135deg,#c17f3a,#7a4a1f)', borderRadius: '24px', minHeight: '320px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'Georgia, serif', fontSize: '20px', transform: 'rotate(-2deg)' }}>
          Est. 2019
        </div>
      </section>

      {/* Menu - card style */}
      <section style={{ background: '#fffaf0', padding: '80px 48px' }}>
        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '36px', textAlign: 'center', marginBottom: '48px' }}>Today's Menu</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '24px', maxWidth: '1000px', margin: '0 auto' }}>
          {[['Flat White','Velvety espresso, steamed milk','₹180'],['Croissant','Buttery, flaky, baked fresh','₹120'],['Avocado Toast','Sourdough, chili flakes, lime','₹240'],['Cold Brew','18-hour steeped, smooth','₹200']].map(([n,d,p]) => (
            <div key={n} style={{ background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 20px rgba(193,127,58,0.1)' }}>
              <div style={{ height: '120px', background: '#f5e6c8', borderRadius: '12px', marginBottom: '16px' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '18px' }}>{n}</h3>
                <span style={{ fontWeight: 700, color: '#c17f3a' }}>{p}</span>
              </div>
              <p style={{ color: '#888', fontSize: '13px', marginTop: '6px' }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reservation strip */}
      <section style={{ background: '#2e1c0a', color: '#fff', padding: '60px 48px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '28px', marginBottom: '20px' }}>Save Your Table</h2>
        <button style={{ background: '#f5b040', color: '#2e1c0a', border: 'none', padding: '14px 36px', borderRadius: '100px', fontWeight: 700 }}>Reserve Now</button>
      </section>
      <style>{`@media (max-width:768px){ .cafe-hero{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  )
}
