import { brainOgImage, OG_SIZE } from '@/lib/og-image'
import { SHARE_IMAGE_ALT } from '@/lib/share-images'

// Share image of the English landing.
export const alt = SHARE_IMAGE_ALT.en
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
