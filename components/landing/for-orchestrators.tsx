import type { LandingContent } from '@/content/landing.types'
import { Badge } from './badge'
import { GlassPhone } from './glass-frame'
import { RevealSection } from './reveal-section'

type ForOrchestratorsProps = {
  content: LandingContent['forOrchestrators']
  badges: LandingContent['badges']
}

// Section 6 : pour les orchestrateurs. Frise posée sur une grille en perspective (CSS seul), puis trois profils.
export function ForOrchestrators({ content, badges }: ForOrchestratorsProps) {
  const titleId = `${content.id}-titre`
  return (
    <RevealSection id={content.id} className="lp-section lp-orch" labelledBy={titleId}>
      <div className="lp-container">
        <div className="lp-orch__grid">
          <header className="lp-section__head lp-reveal">
            <p className="lp-eyebrow">{content.eyebrow}</p>
            <h2 id={titleId} className="lp-h2">
              {content.title}
            </h2>
            <p className="lp-lead">{content.text}</p>
          </header>
          <div className="lp-orch__phone lp-reveal lp-reveal--delay-1">
            <GlassPhone image={content.phone} sizes="(min-width: 1024px) 300px, min(300px, calc(100vw - 32px))" />
          </div>
        </div>

        <div className="lp-timeline lp-reveal">
          <div className="lp-timeline__floor" aria-hidden="true" />
          <ol className="lp-timeline__cols" aria-label={content.timelineLabel}>
            {content.timeline.map((column, index) => (
              <li key={`${column.status}-${index}`} className={`lp-timeline__col lp-timeline__col--${column.status}`}>
                <p className="lp-timeline__when">
                  <Badge variant={column.status} label={badges[column.status]} />
                  {column.season ? <span className="lp-timeline__season">{column.season}</span> : null}
                </p>
                <ul className="lp-timeline__items">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      {item.label}
                      {item.detail ? <span className="lp-timeline__detail"> {item.detail}</span> : null}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <ul className="lp-cards lp-cards--three" aria-label={content.profilesLabel}>
          {content.profiles.map((profile, index) => (
            <li key={profile.title} className={`lp-card lp-reveal lp-reveal--delay-${Math.min(index, 2)}`}>
              <h3 className="lp-h3">{profile.title}</h3>
              <p className="lp-card__text">{profile.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  )
}
