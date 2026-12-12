import { Check } from 'lucide-react'
import type { LandingContent } from '@/content/landing.types'
import { AcqLink } from './acq-link'

type HeroProps = {
  content: LandingContent['hero']
}

// Texte du hero : moitié gauche sur ordinateur. Le cerveau 3D est rendu par la scène
// collée derrière (voir BrainCanvas dans app/(fr)/page.tsx), à droite sur ordinateur.
export function Hero({ content }: HeroProps) {
  return (
    <section id={content.id} className="lp-hero" aria-labelledby={`${content.id}-titre`}>
      <div className="lp-container">
        <div className="lp-hero__copy">
          <p className="lp-hero__eyebrow">
            <span className="lp-hero__eyebrow-dot" aria-hidden="true" />
            {content.eyebrow}
          </p>

          <h1 id={`${content.id}-titre`} className="lp-hero__title">
            <span className="lp-hero__title-lead">{content.titleLead}</span>{' '}
            <span className="lp-hero__title-accent">{content.titleAccent}</span>
          </h1>

          <p className="lp-hero__subtitle">{content.subtitle}</p>

          <div className="lp-hero__actions">
            <AcqLink href={content.primaryCta.href} className="lp-btn lp-btn--primary">
              {content.primaryCta.label}
            </AcqLink>
            <a href={content.secondaryCta.href} className="lp-btn lp-btn--ghost">
              {content.secondaryCta.label}
            </a>
          </div>

          <p className="lp-hero__reassurance">{content.reassurance}</p>

          <ul className="lp-hero__checks">
            {content.checks.map((check) => (
              <li key={check} className="lp-hero__check">
                <span className="lp-hero__check-icon" aria-hidden="true">
                  <Check size={14} strokeWidth={3} />
                </span>
                {check}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
