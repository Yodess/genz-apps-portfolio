import type { Metadata, Viewport } from 'next'
import { Orbitron, Rajdhani, Amiri, Fira_Code } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Fonts SaaS Quest chargées GLOBALEMENT (réutilisées par toute la app + /jointheproject).
// preload: false : elles restent chargées là où elles servent (blog, /services, /jointheproject), sans être
// préchargées sur la landing Genz-brain, qui a ses propres polices (components/landing/landing-fonts.ts).
const orbitron = Orbitron({ subsets: ['latin'], weight: ['500', '700', '900'], variable: '--font-orbitron', display: 'swap', preload: false })
const rajdhani = Rajdhani({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-rajdhani', display: 'swap', preload: false })
const amiri = Amiri({ subsets: ['arabic'], weight: ['400', '700'], variable: '--font-amiri', display: 'swap', preload: false })
const firaCode = Fira_Code({ subsets: ['latin'], variable: '--font-fira-code', display: 'swap', preload: false })

const SITE_URL = 'https://www.genz-apps.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'GenZ Apps | Applications Web, PWA & Agents IA sur mesure en Algérie',
    template: '%s — GenZ Apps',
  },
  description: 'GenZ Apps — Développeur full-stack spécialisé en PWA, applications métier sur mesure et agents IA auto-hébergés. Des apps livrées en production qui résolvent de vrais problèmes business.',
  // Mots-clés orientés Genz (Brain, Connect, Media : l'accueil) ; le portfolio vit sur /services.
  keywords: [
    'Genz', 'Genz Brain', 'Genz Connect', 'Genz Media', 'affiliation Algérie', 'media buying', 'second cerveau', 'second brain', 'prise de notes IA', 'notes YouTube', 'transcription vidéo',
    'agents IA', "cerveau d'entreprise", 'un cerveau par client', 'Markdown', 'Obsidian', 'Algérie',
    'GenZ Apps',
  ],
  authors: [{ name: 'GenZ Apps', url: SITE_URL }],
  creator: 'GenZ Apps',
  openGraph: {
    title: 'GenZ Apps | Applications Web, PWA & Agents IA sur mesure en Algérie',
    description: 'Développeur full-stack spécialisé en applications métier et agents IA. Des apps livrées en production, pas des maquettes.',
    url: SITE_URL,
    siteName: 'GenZ Apps',
    type: 'website',
    locale: 'fr_FR',
    // L'image OG est générée par app/opengraph-image.tsx (convention de fichier Next).
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GenZ Apps | Applications Web, PWA & Agents IA sur mesure en Algérie',
    description: 'Développeur full-stack spécialisé en applications métier et agents IA.',
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: '#0f0f13',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${orbitron.variable} ${rajdhani.variable} ${amiri.variable} ${firaCode.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
