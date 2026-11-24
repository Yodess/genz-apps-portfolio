import type { LandingStatus } from '@/content/landing.types'

type BadgeProps = {
  variant: LandingStatus
  label: string
}

// Badge de statut unique de la landing : « Disponible » (cyan) ou « En route » (violet).
export function Badge({ variant, label }: BadgeProps) {
  return (
    <span className={`lp-badge lp-badge--${variant}`}>
      <span className="lp-badge__dot" aria-hidden="true" />
      {label}
    </span>
  )
}
