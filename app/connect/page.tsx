import { connectFr } from '@/content/connect.fr'
import { ProductPage } from '@/components/landing/product-page'
import { LANDING_FONT_CLASSES } from '@/components/landing/landing-fonts'
import { landingViewport, productMetadata } from '@/lib/landing-metadata'

// Page produit GenZ Connect (affiliation), en français. Autres langues : lot suivant.
export const metadata = productMetadata(connectFr)
export const viewport = landingViewport

export default function ConnectPage() {
  return <ProductPage content={connectFr} fontClassName={LANDING_FONT_CLASSES} />
}
