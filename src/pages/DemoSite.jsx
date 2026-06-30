import React, { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { demoSites } from '../sections/Gallery'
import SalonSite from '../demos/SalonSite'
import LabSite from '../demos/LabSite'
import CafeSite from '../demos/CafeSite'
import GymSite from '../demos/GymSite'
import DentalSite from '../demos/DentalSite'
import RealEstateSite from '../demos/RealEstateSite'
import LawFirmSite from '../demos/LawFirmSite'
import ArchitectureSite from '../demos/ArchitectureSite'
import HotelSite from '../demos/HotelSite'
import InteriorSite from '../demos/InteriorSite'

const map = {
  salon: SalonSite,
  lab: LabSite,
  cafe: CafeSite,
  gym: GymSite,
  dental: DentalSite,
  realestate: RealEstateSite,
  lawfirm: LawFirmSite,
  architecture: ArchitectureSite,
  hotel: HotelSite,
  interior: InteriorSite,
}

export default function DemoSite() {
  const { slug } = useParams()
  const meta = demoSites.find(s => s.slug === slug)
  const Component = map[slug]

  useEffect(() => {
    if (meta) document.title = `${meta.title} — Concept by SOCHSMART`
    window.scrollTo(0, 0)
  }, [slug])

  if (!Component || !meta) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px', background: '#070707', color: '#fff' }}>
        <p>Concept not found.</p>
        <Link to="/" className="btn-primary">Back Home</Link>
      </div>
    )
  }

  return (
    <div>
      {/* Demo banner */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 2000,
        background: '#0a0a0a', borderBottom: '1px solid #222', padding: '10px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap'
      }}>
        <span style={{ fontSize: '12px', color: '#888' }}>
          🎨 Concept demo by <strong style={{ color: '#3b82f6' }}>SOCHSMART</strong> — showcasing design for {meta.industry}
        </span>
        <Link to="/#gallery" style={{ fontSize: '12px', color: '#fff', background: '#1a1a1a', padding: '6px 14px', borderRadius: '100px', border: '1px solid #2a2a2a' }}>
          ← Back to Gallery
        </Link>
      </div>
      <div style={{ paddingTop: '44px' }}>
        <Component />
      </div>
    </div>
  )
}
