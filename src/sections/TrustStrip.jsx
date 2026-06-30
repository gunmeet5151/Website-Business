import React from 'react'

export default function TrustStrip() {
  const badges = ['SSL Secured', 'Mobile Optimized', 'Google Indexed', 'GDPR Aware', '99.9% Uptime']
  return (
    <div style={{ padding: '32px 0', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
        {badges.map(b => (
          <div key={b} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#666', fontSize: '13px' }}>
            <span style={{ color: '#3b82f6' }}>✓</span> {b}
          </div>
        ))}
      </div>
    </div>
  )
}
