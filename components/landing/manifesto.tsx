import type { LandingContent } from '@/content/landing.types'
import { RevealSection } from './reveal-section'

type ManifestoProps = {
  content: LandingContent['manifesto']
}

// Bande problème : deux lignes énormes qui apparaissent au défilement.
export function Manifesto({ content }: ManifestoProps) {
  return (
    <RevealSection id={content.id} className="lp-manifesto" threshold={0.3}>
      <div className="lp-container">
        <h2 className="lp-manifesto__title">
          <span className="lp-manifesto__line lp-reveal">{content.lineOne}</span>{' '}
          <span className="lp-manifesto__line lp-manifesto__line--accent lp-reveal lp-reveal--delay-1">
            {content.lineTwo}
          </span>
        </h2>
        <p className="lp-manifesto__text lp-reveal lp-reveal--delay-2">{content.paragraph}</p>
      </div>
    </RevealSection>
  )
}
