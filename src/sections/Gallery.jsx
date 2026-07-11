import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useInView } from '../hooks/useInView'

export const demoSites = [
  {
    slug: 'salon',
    title: 'Lumière Hair Studio',
    industry: 'Luxury Hair Salon',
    desc: 'An elegant, photography-driven salon website with online booking, service menus, and a curated Instagram-style gallery.',
    palette: ['#1a0a0f', '#d4a5b5', '#f5e6ec'],
    accent: '#d4a5b5',
    tag: 'Beauty & Wellness',
    gradient: 'linear-gradient(135deg, #1a0a0f 0%, #3d1a28 100%)',
    accentGrad: 'linear-gradient(135deg, #d4a5b5, #f5e6ec)',
  },
  {
    slug: 'lab',
    title: 'LifePath Diagnostics',
    industry: 'Blood Test Laboratory',
    desc: 'A clinical yet modern medical lab website with test packages, appointment booking, doctor profiles, and report tracking.',
    palette: ['#050d1a', '#0066cc', '#e8f4ff'],
    accent: '#0ea5e9',
    tag: 'Healthcare',
    gradient: 'linear-gradient(135deg, #050d1a, #0d2040)',
    accentGrad: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
  },
  {
    slug: 'cafe',
    title: 'Ember & Grain Café',
    industry: 'Modern Specialty Café',
    desc: 'A warm, inviting café website with a full digital menu, online reservations, loyalty program, and local SEO optimization.',
    palette: ['#1c1108', '#c17f3a', '#f5e6c8'],
    accent: '#c17f3a',
    tag: 'F&B',
    gradient: 'linear-gradient(135deg, #1c1108, #2e1c0a)',
    accentGrad: 'linear-gradient(135deg, #c17f3a, #f5b040)',
  },
  {
    slug: 'gym',
    title: 'APEX Performance',
    industry: 'Premium Gym',
    desc: 'An aggressive, bold gym website with membership plans, BMI calculator, trainer profiles, and transformation galleries.',
    palette: ['#050505', '#dc2626', '#ff4444'],
    accent: '#dc2626',
    tag: 'Fitness',
    gradient: 'linear-gradient(135deg, #050505, #1a0808)',
    accentGrad: 'linear-gradient(135deg, #dc2626, #ef4444)',
  },
  {
    slug: 'dental',
    title: 'SmilePerfect Dental',
    industry: 'Dental Clinic',
    desc: 'A clean, trustworthy dental clinic website with treatment pages, team bios, appointment scheduling, and insurance info.',
    palette: ['#f0f8ff', '#005fa3', '#ffffff'],
    accent: '#0284c7',
    tag: 'Dental Care',
    gradient: 'linear-gradient(135deg, #041220, #0d2d50)',
    accentGrad: 'linear-gradient(135deg, #0284c7, #38bdf8)',
  },
  {
    slug: 'realestate',
    title: 'Aurum Properties',
    industry: 'Luxury Real Estate Agency',
    desc: 'A sophisticated real estate website with property listings, advanced search filters, virtual tours, and agent profiles.',
    palette: ['#0a0a0a', '#c9a84c', '#f5f0e0'],
    accent: '#c9a84c',
    tag: 'Real Estate',
    gradient: 'linear-gradient(135deg, #0a0a0a, #1a1508)',
    accentGrad: 'linear-gradient(135deg, #c9a84c, #f0d080)',
  },
  {
    slug: 'lawfirm',
    title: 'Meridian & Partners',
    industry: 'Corporate Law Firm',
    desc: 'A commanding law firm website with practice areas, attorney profiles, case results, and a secure client portal form.',
    palette: ['#070912', '#8b9dc3', '#c8d3e8'],
    accent: '#8b9dc3',
    tag: 'Legal',
    gradient: 'linear-gradient(135deg, #070912, #0e1428)',
    accentGrad: 'linear-gradient(135deg, #8b9dc3, #c8d3e8)',
  },
  {
    slug: 'architecture',
    title: 'Forma Studio',
    industry: 'Architecture Studio',
    desc: 'A portfolio-first architecture website with full-bleed project imagery, studio philosophy, team, and press features.',
    palette: ['#f2f0ee', '#1a1a1a', '#888888'],
    accent: '#b0b0b0',
    tag: 'Architecture',
    gradient: 'linear-gradient(135deg, #111111, #222222)',
    accentGrad: 'linear-gradient(135deg, #888888, #e8e8e8)',
  },
  {
    slug: 'hotel',
    title: 'Riviera Boutique Hotel',
    industry: 'Boutique Hotel',
    desc: 'A luxury hotel website with full-screen room galleries, amenities showcase, seamless reservation flow, and local area guide.',
    palette: ['#0c0c0a', '#b8a875', '#f5f0e0'],
    accent: '#b8a875',
    tag: 'Hospitality',
    gradient: 'linear-gradient(135deg, #0c0c0a, #1a1810)',
    accentGrad: 'linear-gradient(135deg, #b8a875, #e8d9a0)',
  },
  {
    slug: 'interior',
    title: 'Terrain Interiors',
    industry: 'Interior Design Studio',
    desc: 'An earth-toned, gallery-forward interior design website with project showcases, mood boards, and consultation booking.',
    palette: ['#1a1510', '#c4956a', '#e8d5b8'],
    accent: '#c4956a',
    tag: 'Interior Design',
    gradient: 'linear-gradient(135deg, #1a1510, #2a1f14)',
    accentGrad: 'linear-gradient(135deg, #c4956a, #e8b87a)',
  },
]

export default function Gallery() {
  const navigate = useNavigate()
  const [ref, inView] = useInView()

  return (
    <section className="section" id="gallery" ref={ref}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span className="eyebrow">Design Showcase</span>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '16px' }}>
            Website Gallery
          </h2>
          <p style={{ color: '#777', maxWidth: '600px', margin: '0 auto 12px', fontSize: '17px' }}>
            10 concept websites built to showcase design versatility across industries.
          </p>
        </div>

        {/* Disclaimer */}
        <div style={{ textAlign: 'center', marginBottom: '56px', padding: '16px 24px', background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: '12px', maxWidth: '720px', margin: '0 auto 56px' }}>
          <p style={{ fontSize: '13px', color: '#666', lineHeight: 1.6 }}>
            <strong style={{ color: '#3b82f6' }}>Design Concepts:</strong> These are professionally designed concept websites created to demonstrate design capabilities across different industries. Every client receives a completely custom website tailored to their specific business.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {demoSites.map((site, i) => (
            <div key={site.slug} style={{
              background: '#111', border: '1px solid #1e1e1e', borderRadius: '20px',
              overflow: 'hidden', transition: 'all 0.35s ease', position: 'relative',
              opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(32px)',
              transitionDelay: `${i * 0.04}s`, transitionDuration: '0.5s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-8px)'
              e.currentTarget.style.borderColor = site.accent + '50'
              e.currentTarget.style.boxShadow = `0 24px 48px ${site.accent}15`
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.borderColor = '#1e1e1e'
              e.currentTarget.style.boxShadow = 'none'
            }}>
              {/* Preview area */}
              <div style={{ height: '200px', background: site.gradient, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* Browser mockup */}
                <div style={{ width: '85%', background: 'rgba(0,0,0,0.5)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', display: 'flex', gap: '6px', alignItems: 'center' }}>
                    {['#ff5f56','#ffbd2e','#27c93f'].map(c => <span key={c} style={{ width: '8px', height: '8px', borderRadius: '50%', background: c, display: 'block' }} />)}
                    <div style={{ flex: 1, height: '14px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', marginLeft: '8px' }} />
                  </div>
                  <div style={{ height: '110px', background: site.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '8px', padding: '16px' }}>
                    <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', color: site.accent, textTransform: 'uppercase', fontFamily: 'Space Grotesk, sans-serif' }}>{site.title}</div>
                    <div style={{ width: '60px', height: '2px', background: site.accentGrad }} />
                    <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)' }}>{site.industry}</div>
                  </div>
                </div>
                <div style={{ position: 'absolute', top: '12px', right: '12px', background: site.accent + '30', border: `1px solid ${site.accent}50`, borderRadius: '100px', padding: '4px 10px', fontSize: '11px', color: site.accent, fontWeight: 600 }}>{site.tag}</div>
              </div>

              {/* Info */}
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '18px', marginBottom: '6px' }}>{site.title}</h3>
                <p style={{ fontSize: '12px', color: site.accent, fontWeight: 500, marginBottom: '12px' }}>{site.industry}</p>
                <p style={{ fontSize: '13px', color: '#666', lineHeight: 1.6, marginBottom: '20px' }}>{site.desc}</p>
                <button
                  onClick={() => navigate(`/demo/${site.slug}`)}
                  style={{ width: '100%', padding: '12px', background: 'transparent', border: `1px solid ${site.accent}40`, borderRadius: '10px', color: site.accent, fontWeight: 600, fontSize: '13px', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = site.accent + '15'; e.currentTarget.style.borderColor = site.accent }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = site.accent + '40' }}
                >
                  View Concept Site →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}