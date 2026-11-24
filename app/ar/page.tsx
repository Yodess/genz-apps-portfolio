import { Readex_Pro } from 'next/font/google'
import { landingAr } from '@/content/landing.ar'
import { Landing } from '@/components/landing/landing'
import { landingMetadata, landingViewport } from '@/lib/landing-metadata'

// Landing Genz-brain en arabe (de droite à gauche).
// Police : Readex Pro, appliquée à cette route seulement (Bricolage et Source Sans n'ont pas de glyphes arabes).
// preload: false : Turbopack préchargeait son fichier latin sur toutes les landings, et jamais le fichier arabe ;
// le fichier arabe est chargé à la demande par la CSS (display: swap).
const readex = Readex_Pro({ subsets: ['arabic', 'latin'], variable: '--font-readex', display: 'swap', preload: false })

export const metadata = landingMetadata(landingAr)
export const viewport = landingViewport

export default function HomeAr() {
  return <Landing content={landingAr} fontClassName={readex.variable} />
}
