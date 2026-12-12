import { brainOgImage, OG_SIZE } from '@/lib/og-image'

// Image de partage de la page GenZ Diag.
export const alt = 'GenZ Diag — Sache si ta pub peut être rentable, avant de la payer.'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return brainOgImage({
    titleLead: 'Sache si ta pub peut être rentable.',
    titleAccent: 'Avant de la payer.',
    subtitle: 'Un questionnaire, deux agents IA qui se contredisent, un media buyer qui relit. Marge et CPA calculés, pas devinés.',
    tagline: 'GenZ Diag · diagnostic media buying · suite GenZ',
  })
}
