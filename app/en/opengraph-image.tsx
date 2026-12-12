import { brainOgImage, OG_SIZE } from '@/lib/og-image'

// Share image of the English landing.
export const alt = 'Genz: learn, recommend, sell. One account.'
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
