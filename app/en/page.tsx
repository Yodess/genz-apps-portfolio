import { landingEn } from '@/content/landing.en'
import { Landing } from '@/components/landing/landing'
import { LANDING_FONT_CLASSES } from '@/components/landing/landing-fonts'
import { landingMetadata, landingViewport } from '@/lib/landing-metadata'

// Landing Genz-brain en anglais.
export const metadata = landingMetadata(landingEn)
export const viewport = landingViewport

export default function HomeEn() {
  return <Landing content={landingEn} fontClassName={LANDING_FONT_CLASSES} />
}
