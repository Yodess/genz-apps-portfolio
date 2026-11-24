import type { LandingContent } from '@/content/landing.types'
import { hasPixels } from '@/lib/pixels'
import { ConsentResetButton } from './consent-banner'

type LandingFooterProps = {
  content: LandingContent['footer']
}

// Pied de page : signature, liens, et réouverture du bandeau des pixels (si des pixels sont configurés).
export function LandingFooter({ content }: LandingFooterProps) {
  return (
    <footer className="lp-footer">
      <div className="lp-container lp-footer__inner">
        <p className="lp-footer__tagline">{content.tagline}</p>
        <nav aria-label={content.navLabel}>
          <ul className="lp-footer__links">
            {content.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="lp-footer__link"
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
            {hasPixels() ? (
              <li>
                <ConsentResetButton label={content.consentReset} />
              </li>
            ) : null}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
