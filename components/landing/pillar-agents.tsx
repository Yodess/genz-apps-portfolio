import type { LandingContent } from '@/content/landing.types'
import { Badge } from './badge'
import { RevealSection } from './reveal-section'

type PillarAgentsProps = {
  content: LandingContent['pillarAgents']
  badges: LandingContent['badges']
}

// Section 5 : pilier 2, l'agent système et les agents de l'utilisateur.
export function PillarAgents({ content, badges }: PillarAgentsProps) {
  const titleId = `${content.id}-titre`
  return (
    <RevealSection id={content.id} className="lp-section lp-agents" labelledBy={titleId}>
      <div className="lp-container">
        <header className="lp-section__head lp-reveal">
          <p className="lp-eyebrow">{content.eyebrow}</p>
          <h2 id={titleId} className="lp-h2">
            {content.title}
          </h2>
          <p className="lp-lead">{content.text}</p>
        </header>

        <ul className="lp-cards lp-cards--two">
          {content.cards.map((card, index) => (
            <li
              key={card.name}
              className={`lp-card lp-agent lp-agent--${card.role} lp-reveal lp-reveal--delay-${index % 2}`}
            >
              <div className="lp-card__head">
                <span className="lp-agent__avatar" aria-hidden="true">
                  {card.name.charAt(0)}
                </span>
                <div className="lp-agent__name">
                  <h3 className="lp-h3">{card.name}</h3>
                  {card.kind ? <span className="lp-agent__kind">{card.kind}</span> : null}
                </div>
                <Badge variant={card.status} label={badges[card.status]} />
              </div>
              <p className={`lp-card__text${card.quote ? ' lp-card__text--quote' : ''}`}>{card.text}</p>
            </li>
          ))}
        </ul>

        <p className="lp-footnote lp-reveal">{content.footnote}</p>
      </div>
    </RevealSection>
  )
}
