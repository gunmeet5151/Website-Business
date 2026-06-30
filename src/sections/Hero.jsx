import React, { useEffect, useRef } from 'react'

export default function Hero() {
  const heroRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 }
      const orbs = heroRef.current?.querySelectorAll('.orb')
      orbs?.forEach((orb, i) => {
        const factor = (i + 1) * 20
        orb.style.transform = `translate(${mouseRef.current.x * factor}px, ${mouseRef.current.y * factor}px)`
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section ref={heroRef} style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', textAlign: 'center', padding: '120px 24px 80px' }}>
      
      {/* Background orbs */}
      <div className="orb" style={{ position: 'absolute', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)', top: '5%', left: '-10%', transition: 'transform 0.6s ease', pointerEvents: 'none' }} />
      <div className="orb" style={{ position: 'absolute', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)', bottom: '0%', right: '-10%', transition: 'transform 0.8s ease', pointerEvents: 'none' }} />
      <div className="orb" style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)', top: '40%', left: '40%', transition: 'transform 1s ease', pointerEvents: 'none' }} />

      {/* Grid overlay */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '80px 80px', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
        {/* Badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: '100px', padding: '8px 16px', marginBottom: '40px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#3b82f6', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          <span style={{ fontSize: '13px', color: '#3b82f6', fontWeight: 500 }}>Premium Web Design Agency — India</span>
        </div>

        <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(44px, 7vw, 88px)', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.03em', marginBottom: '28px' }}>
          Your Business Deserves<br />
          <span className="grad-text">More Than Just</span><br />
          a Website.
        </h1>

        <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: '#888', maxWidth: '580px', margin: '0 auto 48px', lineHeight: 1.7 }}>
          We design fast, modern, SEO-ready websites that help businesses attract customers, rank on Google, and grow consistently online.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '72px' }}>
          <button className="btn-primary" style={{ fontSize: '16px', padding: '16px 32px' }} onClick={() => scrollTo('#contact')}>
            Book Free Consultation
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
          <button className="btn-ghost" style={{ fontSize: '16px', padding: '16px 32px' }} onClick={() => scrollTo('#gallery')}>
            View Website Gallery
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '48px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[['50+', 'Projects Delivered'], ['98%', 'Client Satisfaction'], ['3x', 'Avg Traffic Growth'], ['48h', 'First Draft']].map(([num, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '32px', fontWeight: 700, background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{num}</div>
              <div style={{ fontSize: '13px', color: '#555', marginTop: '4px' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', opacity: 0.4 }}>
        <span style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Scroll</span>
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, #3b82f6, transparent)', animation: 'scrollLine 2s ease-in-out infinite' }} />
      </div>

      <style>{`
        @keyframes pulse { 0%,100% { opacity: 1 } 50% { opacity: 0.4 } }
        @keyframes scrollLine { 0% { transform: scaleY(0); transformOrigin: top } 100% { transform: scaleY(1); opacity: 0; transformOrigin: top } }
      `}</style>
    </section>
  )
}
