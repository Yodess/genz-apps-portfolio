import type { LandingLink } from '@/content/landing.types'
import { AcqLink } from './acq-link'

// Barre collante du téléphone (masquée sur ordinateur) : l'appel principal reste à portée de pouce.
// Le bandeau de consentement s'empile au-dessus (voir .lp-consent dans landing.css).
export function StickyCta({ link }: { link: LandingLink }) {
  return (
    <div className="lp-sticky">
      <AcqLink href={link.href} className="lp-btn lp-btn--primary">
        {link.label}
      </AcqLink>
    </div>
  )
}
