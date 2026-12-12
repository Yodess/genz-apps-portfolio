import type { Metadata, Viewport } from 'next'
import { shareImage } from '@/lib/share-images'

const SITE_URL = 'https://www.genz-apps.com'

// Métadonnées par défaut du site, reprises par les trois layouts racines (une page peut les remplacer).
export const siteMetadata: Metadata = {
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
    // L'image est servie par app/opengraph-image.tsx ; elle est déclarée ici (voir lib/share-images.ts).
    images: [shareImage('fr')],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GenZ Apps | Applications Web, PWA & Agents IA sur mesure en Algérie',
    description: 'Développeur full-stack spécialisé en applications métier et agents IA.',
    images: [shareImage('fr')],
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

export const siteViewport: Viewport = {
  themeColor: '#0f0f13',
  width: 'device-width',
  initialScale: 1,
}
