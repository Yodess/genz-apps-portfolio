import type { LandingContent } from '@/content/landing.types'
import { Badge } from './badge'
import { GlassWindow } from './glass-frame'
import { RevealSection } from './reveal-section'

type PillarCaptureProps = {
  content: LandingContent['pillarCapture']
  badges: LandingContent['badges']
}

// Section 4 : pilier 1, la capture. Extrait d'une note réelle rendu en HTML (pas une image).
export function PillarCapture({ content, badges }: PillarCaptureProps) {
  const titleId = `${content.id}-titre`
  const { note } = content
  return (
    <RevealSection id={content.id} className="lp-section lp-pillar" labelledBy={titleId}>
      <div className="lp-container">
        <div className="lp-pillar__grid">
          <header className="lp-section__head lp-reveal">
            <p className="lp-eyebrow">
              {content.eyebrow}
              <Badge variant={content.status} label={badges[content.status]} />
            </p>
            <h2 id={titleId} className="lp-h2">
              {content.title}
            </h2>
            <p className="lp-lead">{content.text}</p>
          </header>

          <GlassWindow title={note.windowTitle} label={note.label} className="lp-note-window lp-reveal lp-reveal--delay-1">
            <div className="lp-note">
              <p className="lp-note__meta">{note.meta}</p>
              <ul className="lp-note__chips">
                {note.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
              <h3 className="lp-note__title">{note.title}</h3>
              <h4 className="lp-note__heading">{note.keysHeading}</h4>
              <ul className="lp-note__keys">
                {note.keys.map((key) => (
                  <li key={key}>{key}</li>
                ))}
              </ul>
              <h4 className="lp-note__heading">{note.ideasHeading}</h4>
              <ol className="lp-note__ideas">
                {note.ideas.map((idea) => (
                  <li key={idea.text}>
                    <strong>{idea.text}</strong>
                    <span className="lp-note__link">{idea.link}</span>
                  </li>
                ))}
              </ol>
            </div>
          </GlassWindow>
        </div>

        <ul className="lp-cards lp-cards--three">
          {content.cards.map((card, index) => (
            <li key={card.title} className={`lp-card lp-reveal lp-reveal--delay-${Math.min(index, 2)}`}>
              <div className="lp-card__head">
                <h3 className="lp-h3">{card.title}</h3>
                <Badge variant={card.status} label={badges[card.status]} />
              </div>
              <p className="lp-card__text lp-capitalize">{card.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  )
}
