import { brainOgImage, OG_SIZE } from '@/lib/og-image'

// Image de partage de la page GenZ Connect.
export const alt = 'GenZ Connect — Des promoteurs qui recommandent, des vendeurs qui récompensent.'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return brainOgImage({
    titleLead: 'Des promoteurs qui recommandent.',
    titleAccent: 'Des vendeurs qui récompensent.',
    subtitle: 'Un lien par promoteur, les ventes attribuées, les commissions calculées. Shopify, WooCommerce ou ton site.',
    tagline: 'GenZ Connect · affiliation · suite GenZ',
  })
}
