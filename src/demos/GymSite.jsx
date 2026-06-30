import React, { useState } from 'react'

export default function GymSite() {
  const [weight, setWeight] = useState(70)
  const [height, setHeight] = useState(170)
  const bmi = (weight / ((height/100) ** 2)).toFixed(1)

  return (
    <div style={{ background: '#050505', color: '#fff', fontFamily: "'Space Grotesk', sans-serif" }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 48px', borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ fontWeight: 900, fontSize: '22px', letterSpacing: '0.05em' }}>APEX<span style={{ color: '#dc2626' }}>.</span></div>
        <div style={{ display: 'flex', gap: '32px', fontSize: '13px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          <span>Programs</span><span>Trainers</span><span>Pricing</span>
        </div>
        <button style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '10px 24px', fontWeight: 700, fontSize: '13px', clipPath: 'polygon(8% 0,100% 0,92% 100%,0% 100%)' }}>JOIN NOW</button>
      </nav>

      {/* Hero - bold diagonal */}
      <section style={{ position: 'relative', minHeight: '85vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: 0, top: 0, width: '50%', height: '100%', background: 'linear-gradient(135deg,#dc2626,#7a0e0e)', clipPath: 'polygon(30% 0,100% 0,100% 100%,0% 100%)' }} />
        <div style={{ position: 'relative', padding: '0 48px', maxWidth: '600px', zIndex: 1 }}>
          <p style={{ color: '#dc2626', fontWeight: 700, letterSpacing: '0.2em', fontSize: '13px', marginBottom: '20px' }}>NO EXCUSES. NO LIMITS.</p>
          <h1 style={{ fontSize: 'clamp(40px,6vw,72px)', fontWeight: 900, lineHeight: 0.95, textTransform: 'uppercase', marginBottom: '32px' }}>Train Like<br />a Beast</h1>
          <button style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '18px 40px', fontWeight: 800, fontSize: '15px', clipPath: 'polygon(6% 0,100% 0,94% 100%,0 100%)' }}>START FREE TRIAL</button>
        </div>
      </section>

      {/* BMI Calculator widget */}
      <section style={{ padding: '80px 48px', background: '#0d0d0d' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 800, textAlign: 'center', marginBottom: '40px', textTransform: 'uppercase' }}>Check Your BMI</h2>
        <div style={{ maxWidth: '480px', margin: '0 auto', background: '#111', border: '1px solid #2a2a2a', borderRadius: '12px', padding: '32px' }}>
          <label style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase' }}>Weight (kg): {weight}</label>
          <input type="range" min="40" max="150" value={weight} onChange={e => setWeight(+e.target.value)} style={{ width: '100%', margin: '8px 0 20px', accentColor: '#dc2626' }} />
          <label style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase' }}>Height (cm): {height}</label>
          <input type="range" min="140" max="210" value={height} onChange={e => setHeight(+e.target.value)} style={{ width: '100%', margin: '8px 0 24px', accentColor: '#dc2626' }} />
          <div style={{ textAlign: 'center', padding: '20px', background: '#1a0808', borderRadius: '8px' }}>
            <div style={{ fontSize: '36px', fontWeight: 900, color: '#dc2626' }}>{bmi}</div>
            <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase' }}>Your BMI</div>
          </div>
        </div>
      </section>

      {/* Membership plans */}
      <section style={{ padding: '80px 48px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 800, textAlign: 'center', marginBottom: '48px', textTransform: 'uppercase' }}>Membership Plans</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '20px', maxWidth: '1000px', margin: '0 auto' }}>
          {[['Basic','₹999/mo',false],['Pro','₹1,999/mo',true],['Elite','₹3,499/mo',false]].map(([n,p,f]) => (
            <div key={n} style={{ background: f ? 'linear-gradient(180deg,#2a0808,#0d0d0d)' : '#111', border: f ? '1px solid #dc2626' : '1px solid #2a2a2a', borderRadius: '12px', padding: '32px', textAlign: 'center' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, textTransform: 'uppercase', marginBottom: '12px' }}>{n}</h3>
              <div style={{ fontSize: '28px', fontWeight: 900, marginBottom: '20px' }}>{p}</div>
              <button style={{ width: '100%', background: f ? '#dc2626' : 'transparent', border: f ? 'none' : '1px solid #dc2626', color: '#fff', padding: '12px', fontWeight: 700 }}>SELECT PLAN</button>
            </div>
          ))}
        </div>
      </section>

      {/* Trainers */}
      <section style={{ padding: '80px 48px', background: '#0d0d0d' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 800, textAlign: 'center', marginBottom: '40px', textTransform: 'uppercase' }}>Our Trainers</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '20px', maxWidth: '900px', margin: '0 auto' }}>
          {['Arjun Verma','Rita Kapoor','Sameer Joshi'].map(t => (
            <div key={t} style={{ textAlign: 'center' }}>
              <div style={{ aspectRatio: '1', background: 'linear-gradient(135deg,#dc2626,#1a0808)', borderRadius: '8px', marginBottom: '12px' }} />
              <h4 style={{ fontWeight: 700, fontSize: '14px', textTransform: 'uppercase' }}>{t}</h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
