import { brainOgImage, OG_SIZE } from '@/lib/og-image'

// Image de partage de la landing Genz (français). /en a la sienne ; /services garde l'ancienne (GenZ Apps).
export const alt = 'Genz : apprends, recommande, fais vendre. Un seul compte.'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return brainOgImage({
    titleLead: 'Apprends, recommande, fais vendre.',
    titleAccent: 'Un seul compte.',
    subtitle: 'Brain garde ce que tu apprends. Connect compte tes ventes et tes commissions. Media : atelier du media buyer.',
    tagline: 'Brain · Connect · Media',
  })
}
