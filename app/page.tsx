import { landingFr } from '@/content/landing.fr'
import { Landing } from '@/components/landing/landing'
import { LANDING_FONT_CLASSES } from '@/components/landing/landing-fonts'
import { landingMetadata, landingViewport } from '@/lib/landing-metadata'

// Page d'accueil genz-apps.com = landing Genz-brain, en français (/en et /ar pour les autres langues).
// L'ancien portfolio GenZ Apps vit sur /services.

export const metadata = landingMetadata(landingFr)
export const viewport = landingViewport

export default function Home() {
  return <Landing content={landingFr} fontClassName={LANDING_FONT_CLASSES} />
}
