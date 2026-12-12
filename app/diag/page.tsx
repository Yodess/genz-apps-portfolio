import { diagFr } from '@/content/diag.fr'
import { ProductPage } from '@/components/landing/product-page'
import { LANDING_FONT_CLASSES } from '@/components/landing/landing-fonts'
import { landingViewport, productMetadata } from '@/lib/landing-metadata'

// Page produit GenZ Diag (diagnostic media buying), en français. Autres langues : lot suivant.
export const metadata = productMetadata(diagFr)
export const viewport = landingViewport

export default function DiagPage() {
  return <ProductPage content={diagFr} fontClassName={LANDING_FONT_CLASSES} />
}
