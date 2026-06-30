import React, { useState } from 'react'

export default function RealEstateSite() {
  const [filter, setFilter] = useState('All')
  const properties = [
    { name: 'Skyline Penthouse', type: 'Apartment', price: '₹4.2 Cr', loc: 'South Mumbai' },
    { name: 'Garden Villa Estate', type: 'Villa', price: '₹8.5 Cr', loc: 'Lonavala' },
    { name: 'The Crown Residences', type: 'Apartment', price: '₹2.8 Cr', loc: 'Pune' },
    { name: 'Oceanview Manor', type: 'Villa', price: '₹12 Cr', loc: 'Goa' },
  ]
  const filtered = filter === 'All' ? properties : properties.filter(p => p.type === filter)

  return (
    <div style={{ background: '#0a0a0a', color: '#f5f0e0', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 48px', borderBottom: '1px solid #2a2410' }}>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: '22px', color: '#c9a84c' }}>AURUM</div>
        <div style={{ display: 'flex', gap: '32px', fontSize: '13px', letterSpacing: '0.05em' }}>
          <span>Properties</span><span>Sell</span><span>Agents</span>
        </div>
        <button style={{ background: 'transparent', border: '1px solid #c9a84c', color: '#c9a84c', padding: '10px 24px', fontSize: '13px' }}>Inquire</button>
      </nav>

      <section style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '48px', background: 'radial-gradient(circle at 50% 30%, rgba(201,168,76,0.08), transparent 60%)' }}>
        <p style={{ letterSpacing: '0.3em', fontSize: '12px', color: '#c9a84c', marginBottom: '24px' }}>EXCLUSIVE LISTINGS</p>
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(36px,6vw,68px)', marginBottom: '32px' }}>Live Beyond<br />the Ordinary</h1>

        {/* Search filter bar */}
        <div style={{ display: 'flex', gap: '12px', background: '#141414', padding: '8px', borderRadius: '100px', border: '1px solid #2a2410' }}>
          {['All','Apartment','Villa'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '10px 20px', borderRadius: '100px', fontSize: '13px', border: 'none',
              background: filter === f ? '#c9a84c' : 'transparent', color: filter === f ? '#0a0a0a' : '#999', fontWeight: 600
            }}>{f}</button>
          ))}
        </div>
      </section>

      {/* Property cards */}
      <section style={{ padding: '40px 48px 100px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '24px' }}>
          {filtered.map(p => (
            <div key={p.name} style={{ background: '#141414', border: '1px solid #2a2410', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ height: '180px', background: 'linear-gradient(135deg,#c9a84c,#3a2f10)' }} />
              <div style={{ padding: '24px' }}>
                <p style={{ color: '#c9a84c', fontSize: '11px', letterSpacing: '0.1em', marginBottom: '8px' }}>{p.type.toUpperCase()} · {p.loc}</p>
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '20px', marginBottom: '12px' }}>{p.name}</h3>
                <div style={{ fontSize: '22px', fontWeight: 700, color: '#f0d080' }}>{p.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Agent CTA */}
      <section style={{ background: '#141414', padding: '60px 48px', textAlign: 'center', borderTop: '1px solid #2a2410' }}>
        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '28px', marginBottom: '20px' }}>Speak With a Specialist Agent</h2>
        <button style={{ background: 'linear-gradient(135deg,#c9a84c,#f0d080)', color: '#0a0a0a', border: 'none', padding: '14px 36px', fontWeight: 700 }}>Schedule a Viewing</button>
      </section>
    </div>
  )
}
