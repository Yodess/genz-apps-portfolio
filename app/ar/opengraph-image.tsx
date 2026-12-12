import { brainOgImage, OG_SIZE } from '@/lib/og-image'
import { SHARE_IMAGE_ALT } from '@/lib/share-images'

// Image de partage de /ar : texte anglais. Le moteur de next/og (satori) n'embarque pas de police arabe
// et ne gère pas l'écriture de droite à gauche ; une version arabe demanderait de charger une police au build.
export const alt = SHARE_IMAGE_ALT.ar
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return brainOgImage({
    titleLead: 'Learn, recommend, sell.',
    titleAccent: 'One account.',
    subtitle: 'Brain keeps what you learn. Connect counts your sales and commissions. Media: the media buyer workshop.',
    tagline: 'Brain · Connect · Media',
  })
}
