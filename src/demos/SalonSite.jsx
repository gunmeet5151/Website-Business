import React from 'react'

const styles = {
  page: { background: '#fdf6f8', color: '#2a1218', fontFamily: "'Plus Jakarta Sans', sans-serif" },
  serif: { fontFamily: "Georgia, 'Times New Roman', serif" },
}

export default function SalonSite() {
  return (
    <div style={styles.page}>
      {/* Hero - full bleed image style */}
      <section style={{ minHeight: '92vh', background: 'linear-gradient(135deg, #3d1a28, #1a0a0f)', color: '#fff', display: 'flex', flexDirection: 'column' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '32px 48px', alignItems: 'center' }}>
          <div style={{ ...styles.serif, fontSize: '24px', letterSpacing: '0.1em' }}>LUMIÈRE</div>
          <div style={{ display: 'flex', gap: '32px', fontSize: '13px', letterSpacing: '0.05em' }}>
            <span>SERVICES</span><span>GALLERY</span><span>ABOUT</span><span>BOOK NOW</span>
          </div>
        </nav>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', flexDirection: 'column', padding: '40px' }}>
          <p style={{ letterSpacing: '0.3em', fontSize: '12px', color: '#d4a5b5', marginBottom: '24px' }}>HAIR · COLOR · BEAUTY</p>
          <h1 style={{ ...styles.serif, fontSize: 'clamp(40px,7vw,90px)', fontWeight: 400, lineHeight: 1.1, marginBottom: '32px' }}>Where Beauty<br /><em>Meets Artistry</em></h1>
          <button style={{ background: 'transparent', border: '1px solid #d4a5b5', color: '#d4a5b5', padding: '16px 40px', letterSpacing: '0.1em', fontSize: '13px' }}>RESERVE YOUR SESSION</button>
        </div>
      </section>

      {/* Services grid - editorial style */}
      <section style={{ padding: '100px 48px', maxWidth: '1100px', margin: '0 auto' }}>
        <p style={{ letterSpacing: '0.2em', fontSize: '12px', color: '#d4a5b5', marginBottom: '16px' }}>OUR CRAFT</p>
        <h2 style={{ ...styles.serif, fontSize: '40px', marginBottom: '56px' }}>Signature Services</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '0', borderTop: '1px solid #e8c5d0' }}>
          {[['Precision Cut','From ₹1,200'],['Balayage Color','From ₹4,500'],['Keratin Treatment','From ₹6,000'],['Bridal Styling','From ₹8,000']].map(([s,p]) => (
            <div key={s} style={{ padding: '32px 16px', borderBottom: '1px solid #e8c5d0', borderRight: '1px solid #e8c5d0' }}>
              <h3 style={{ ...styles.serif, fontSize: '20px', marginBottom: '12px' }}>{s}</h3>
              <p style={{ color: '#a86d7d', fontSize: '14px' }}>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram-style gallery */}
      <section style={{ padding: '0 48px 100px', maxWidth: '1100px', margin: '0 auto' }}>
        <h2 style={{ ...styles.serif, fontSize: '32px', marginBottom: '32px', textAlign: 'center' }}>@lumiere.studio</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '8px' }}>
          {[1,2,3,4,5].map(i => <div key={i} style={{ aspectRatio: '1', background: `linear-gradient(${135+i*30}deg, #e8c5d0, #3d1a28)`, borderRadius: '4px' }} />)}
        </div>
      </section>

      {/* Booking CTA */}
      <section style={{ background: '#1a0a0f', color: '#fff', padding: '80px 48px', textAlign: 'center' }}>
        <h2 style={{ ...styles.serif, fontSize: '36px', marginBottom: '24px' }}>Begin Your Transformation</h2>
        <button style={{ background: 'linear-gradient(135deg,#d4a5b5,#f5e6ec)', color: '#1a0a0f', border: 'none', padding: '16px 48px', fontWeight: 700, letterSpacing: '0.05em' }}>BOOK AN APPOINTMENT</button>
      </section>
    </div>
  )
}
