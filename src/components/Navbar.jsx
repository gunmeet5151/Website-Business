import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ]

  const scrollTo = (id) => {
    setMenuOpen(false)
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: scrolled ? '12px 0' : '20px 0',
      background: scrolled ? 'rgba(7,7,7,0.9)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
      transition: 'all 0.4s ease'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '20px' }}>
          <span style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SOCH</span>
          <span style={{ color: 'white' }}>SMART</span>
        </Link>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }} className="nav-desktop">
          {navLinks.map(l => (
            <button key={l.label} onClick={() => scrollTo(l.href)} style={{
              background: 'none', border: 'none', color: '#aaa', fontSize: '14px',
              fontWeight: 500, transition: 'color 0.2s'
            }}
            onMouseEnter={e => e.target.style.color = '#fff'}
            onMouseLeave={e => e.target.style.color = '#aaa'}
            >{l.label}</button>
          ))}
          <button className="btn-primary" style={{ padding: '10px 22px', fontSize: '13px' }}
            onClick={() => scrollTo('#contact')}>
            Book Free Call
          </button>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          background: 'none', border: '1px solid #333', borderRadius: '8px',
          padding: '8px', display: 'none', flexDirection: 'column', gap: '5px',
          alignItems: 'center', justifyContent: 'center'
        }} className="hamburger" aria-label="Menu">
          {[0,1,2].map(i => (
            <span key={i} style={{ width: '20px', height: '1.5px', background: '#fff', display: 'block', transition: 'all 0.3s',
              transform: menuOpen ? (i===0 ? 'rotate(45deg) translate(4px,4px)' : i===2 ? 'rotate(-45deg) translate(4px,-4px)' : 'scaleX(0)') : 'none'
            }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(7,7,7,0.98)', backdropFilter: 'blur(20px)',
          borderTop: '1px solid #1e1e1e', padding: '24px',
          display: 'flex', flexDirection: 'column', gap: '20px'
        }}>
          {navLinks.map(l => (
            <button key={l.label} onClick={() => scrollTo(l.href)} style={{
              background: 'none', border: 'none', color: '#ccc',
              fontSize: '16px', fontWeight: 500, textAlign: 'left', padding: '4px 0'
            }}>{l.label}</button>
          ))}
          <button className="btn-primary" onClick={() => scrollTo('#contact')}>Book Free Call</button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
