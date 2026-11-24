import { ImageResponse } from 'next/og'

// Image de partage (Open Graph) de la landing Genz-brain, 1200 × 630.
// Charte : fond #070b12, texte #e6eef8, accent cyan #22d3ee, halo violet #a78bfa, point cyan du logo.
export const OG_SIZE = { width: 1200, height: 630 }

const BG = '#070b12'
const TEXT = '#e6eef8'
const MUTED = '#a9b8cc'
const CYAN = '#22d3ee'

type BrainOgText = {
  titleLead: string
  titleAccent: string
  subtitle: string
  tagline: string
}

export function brainOgImage({ titleLead, titleAccent, subtitle, tagline }: BrainOgText) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: `radial-gradient(circle at 82% 38%, rgba(34,211,238,0.28), transparent 42%), radial-gradient(circle at 92% 70%, rgba(167,139,250,0.24), transparent 40%), ${BG}`,
          color: TEXT,
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 700 }}>
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 999,
              background: CYAN,
              boxShadow: '0 0 28px 6px rgba(34,211,238,0.6)',
            }}
          />
          Genz-brain
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 900 }}>
          <div style={{ display: 'flex', fontSize: 76, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05 }}>{titleLead}</div>
          <div style={{ display: 'flex', fontSize: 76, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05, color: CYAN }}>
            {titleAccent}
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 32, lineHeight: 1.35, color: MUTED }}>{subtitle}</div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: MUTED }}>
          <span>{tagline}</span>
          <span>genz-apps.com</span>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  )
}
