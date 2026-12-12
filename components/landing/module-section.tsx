import type { LandingContent, LandingModule } from '@/content/landing.types'
import { AcqLink } from './acq-link'
import { Badge } from './badge'
import { FrameImage, GlassWindow } from './glass-frame'
import { RevealSection } from './reveal-section'

type ModuleSectionProps = {
  content: LandingModule
  badges: LandingContent['badges']
}

// Section d'un outil de Genz (Brain, Connect, Media) : la promesse, le parcours étape par étape, puis les cartes.
// Aucun chiffre : le parcours nomme des états, pas des montants.
export function ModuleSection({ content, badges }: ModuleSectionProps) {
  const titleId = `${content.id}-titre`
  const head = (
    <header className="lp-section__head lp-reveal">
      <p className="lp-eyebrow">
        {content.eyebrow}
        <Badge variant={content.status} label={badges[content.status]} />
      </p>
      <h2 id={titleId} className="lp-h2">
        {content.title}
      </h2>
      <p className="lp-lead">{content.text}</p>
      <AcqLink href={content.cta.href} className="lp-btn lp-btn--primary lp-module__cta">
        {content.cta.label}
      </AcqLink>
    </header>
  )

  return (
    <RevealSection id={content.id} className={`lp-section lp-module lp-module--${content.key}`} labelledBy={titleId}>
      <div className="lp-container">
        {content.frame ? (
          <div className="lp-module__grid">
            {head}
            <div className="lp-module__media lp-reveal lp-reveal--delay-1">
              <GlassWindow title={content.frame.windowTitle}>
                <FrameImage image={content.frame.image} sizes="(min-width: 1024px) 560px, calc(100vw - 32px)" />
              </GlassWindow>
            </div>
          </div>
        ) : (
          head
        )}

        <ol className="lp-flow lp-reveal" aria-label={content.flow.label}>
          {content.flow.items.map((item) => (
            <li key={item.label} className={`lp-flow__item lp-flow__item--${item.tone}`}>
              <span className="lp-flow__label">{item.label}</span>
              <span className="lp-flow__detail">{item.detail}</span>
            </li>
          ))}
        </ol>
        <p className="lp-footnote lp-reveal">{content.flow.note}</p>

        <ul className="lp-cards lp-cards--three" aria-label={content.cardsLabel}>
          {content.cards.map((card, index) => (
            <li key={card.title} className={`lp-card lp-reveal lp-reveal--delay-${index % 3}`}>
              <div className="lp-card__head">
                <h3 className="lp-h3">{card.title}</h3>
                <Badge variant={card.status} label={badges[card.status]} />
              </div>
              <p className="lp-card__text">{card.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  )
}
