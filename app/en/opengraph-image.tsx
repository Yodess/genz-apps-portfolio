import { brainOgImage, OG_SIZE } from '@/lib/og-image'

// Share image of the English landing.
export const alt = "Genz-brain — Your business brain. And your clients' too."
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return brainOgImage({
    titleLead: 'Your business brain.',
    titleAccent: "And your clients' too.",
    subtitle: 'Videos, documents, ideas: notes linked to your projects, and your agents on them.',
    tagline: 'Second brain · agents · one brain per client',
  })
}
