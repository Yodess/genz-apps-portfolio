import { brainOgImage, OG_SIZE } from '@/lib/og-image'

// Image de partage de la landing Genz-brain (français). /en a la sienne ; /services garde l'ancienne (GenZ Apps).
export const alt = "Genz-brain — Ton cerveau d'entreprise. Et celui de tes clients."
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return brainOgImage({
    titleLead: "Ton cerveau d'entreprise.",
    titleAccent: 'Et celui de tes clients.',
    subtitle: 'Vidéos, documents, idées : des notes reliées à tes projets, et tes agents dessus.',
    tagline: 'Second cerveau · agents · un cerveau par client',
  })
}
