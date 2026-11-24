import type { LandingContent } from '@/content/landing.types'
import { RevealSection } from './reveal-section'
import { FrameImage, GlassWindow } from './glass-frame'

type HowItWorksProps = {
  content: LandingContent['howItWorks']
}

// Section 3 : trois étapes, chacune avec sa capture réelle, reliées par une ligne de progression.
export function HowItWorks({ content }: HowItWorksProps) {
  const titleId = `${content.id}-titre`
  return (
    <RevealSection id={content.id} className="lp-section lp-how" labelledBy={titleId}>
      <div className="lp-container">
        <header className="lp-section__head lp-reveal">
          <p className="lp-eyebrow">{content.eyebrow}</p>
          <h2 id={titleId} className="lp-h2">
            {content.title}
          </h2>
          <p className="lp-lead">{content.intro}</p>
        </header>

        <ol className="lp-steps">
          {content.steps.map((step, index) => (
            <li key={step.title} className="lp-step lp-reveal">
              <span className="lp-step__marker" aria-hidden="true">
                {index + 1}
              </span>
              <div className="lp-step__body">
                <h3 className="lp-h3">{step.title}</h3>
                <p className="lp-step__text">{step.text}</p>
                <p className="lp-step__who">{step.who}</p>
              </div>
              <div className="lp-step__media">
                <GlassWindow title={step.windowTitle}>
                  <FrameImage image={step.image} sizes="(min-width: 1024px) 640px, calc(100vw - 32px)" />
                </GlassWindow>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  )
}
