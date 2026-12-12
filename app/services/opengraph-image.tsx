import { ImageResponse } from 'next/og'
import { SHARE_IMAGE_ALT } from '@/lib/share-images'

export const alt = SHARE_IMAGE_ALT.services
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Image de partage de /services (ancien portfolio GenZ Apps), gardée telle quelle depuis que l'accueil est la landing Genz-brain.
// Couleurs alignées sur la palette SaaS Quest (app/globals.css).
const BG = '#0f0f13'
const CARD = '#1a1a24'
const PRIMARY = '#ff6a00'
const ACCENT = '#00d4aa'
const MUTED = '#8a8a9a'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: `radial-gradient(circle at 15% 10%, rgba(124,58,237,0.25), transparent 45%), radial-gradient(circle at 85% 90%, rgba(0,212,170,0.18), transparent 45%), ${BG}`,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          padding: '60px',
          color: 'white',
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 22px',
            borderRadius: 999,
            background: CARD,
            border: '1px solid #2a2a3a',
            color: MUTED,
            fontSize: 22,
            marginBottom: 36,
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: 999, background: ACCENT }} />
          Développeur Full-Stack · Algérie
        </div>

        {/* Title */}
        <div
          style={{
            display: 'flex',
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: -1,
            marginBottom: 18,
          }}
        >
          <span>GenZ</span>
          <span style={{ color: PRIMARY, marginLeft: 18 }}>Apps</span>
        </div>

        {/* Subtitle */}
        <div
          style={{
            color: '#e6e6ea',
            fontSize: 32,
            textAlign: 'center',
            maxWidth: 860,
            lineHeight: 1.3,
          }}
        >
          Applications web, PWA & agents IA livrés en production
        </div>

        {/* Projets */}
        <div style={{ display: 'flex', gap: 14, marginTop: 44 }}>
          {['GenZ Diag', 'ArtisanaDZ', 'Kodiane', 'Makine'].map((p) => (
            <div
              key={p}
              style={{
                padding: '8px 18px',
                borderRadius: 10,
                background: CARD,
                border: '1px solid #2a2a3a',
                color: '#e6e6ea',
                fontSize: 22,
              }}
            >
              {p}
            </div>
          ))}
        </div>

        {/* URL */}
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            color: MUTED,
            fontSize: 22,
          }}
        >
          www.genz-apps.com
        </div>
      </div>
    ),
    { ...size }
  )
}
