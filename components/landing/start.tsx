import type { LandingContent } from '@/content/landing.types'
import { Badge } from './badge'
import { RevealSection } from './reveal-section'

type StartProps = {
  content: LandingContent['start']
  badges: LandingContent['badges']
}

// « Commencer » : trois gestes, sans capture ni chiffre.
export function Start({ content, badges }: StartProps) {
  const titleId = `${content.id}-titre`
  return (
    <RevealSection id={content.id} className="lp-section lp-start" labelledBy={titleId}>
      <div className="lp-container">
        <header className="lp-section__head lp-reveal">
          <p className="lp-eyebrow">
            {content.eyebrow}
            <Badge variant={content.status} label={badges[content.status]} />
          </p>
          <h2 id={titleId} className="lp-h2">
            {content.title}
          </h2>
          <p className="lp-lead">{content.intro}</p>
        </header>
        <ol className="lp-product-steps">
          {content.steps.map((step, index) => (
            <li key={step.title} className={`lp-reveal lp-reveal--delay-${Math.min(index, 2)}`}>
              <h3 className="lp-h3">{step.title}</h3>
              <p className="lp-card__text">{step.text}</p>
              <span className="lp-step__who">{step.who}</span>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  )
}
