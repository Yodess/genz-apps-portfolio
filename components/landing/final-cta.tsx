import type { LandingContent } from '@/content/landing.types'
import { AcqLink } from './acq-link'
import { RevealSection } from './reveal-section'

type FinalCtaProps = {
  content: LandingContent['finalCta']
}

// Section 9 : mot géant devant des disques de verre flous (CSS seul), puis les deux appels.
export function FinalCta({ content }: FinalCtaProps) {
  const titleId = `${content.id}-titre`
  return (
    <RevealSection id={content.id} className="lp-final" labelledBy={titleId}>
      <div className="lp-final__discs" aria-hidden="true">
        <span className="lp-final__disc lp-final__disc--cyan" />
        <span className="lp-final__disc lp-final__disc--violet" />
        <span className="lp-final__disc lp-final__disc--rose" />
      </div>
      <div className="lp-container lp-final__inner">
        <h2 id={titleId} className="lp-final__word lp-reveal">
          {content.word}
        </h2>
        <p className="lp-final__text lp-reveal lp-reveal--delay-1">{content.text}</p>
        <div className="lp-final__actions lp-reveal lp-reveal--delay-2">
          <AcqLink href={content.primary.href} className="lp-btn lp-btn--primary">
            {content.primary.label}
          </AcqLink>
          <a href={content.secondary.href} className="lp-final__secondary">
            {content.secondary.label}
          </a>
        </div>
      </div>
    </RevealSection>
  )
}
