import { Check } from 'lucide-react'
import type { LandingContent, LandingLang } from '@/content/landing.types'
import { AcqLink } from './acq-link'
import { Badge } from './badge'
import { RevealSection } from './reveal-section'
import { NotifyLink, WaitlistForm } from './waitlist-form'

type PricingProps = {
  content: LandingContent['pricing']
  waitlist: LandingContent['waitlist']
  badges: LandingContent['badges']
  lang: LandingLang
}

// Section 7 : quatre offres en cartes de verre, mentions, puis la liste d'attente des abonnements.
export function Pricing({ content, waitlist, badges, lang }: PricingProps) {
  const titleId = `${content.id}-titre`
  const waitlistPlans = content.plans.filter((plan) => plan.status === 'soon').map(({ id, name }) => ({ id, name }))
  return (
    <RevealSection id={content.id} className="lp-section lp-pricing" labelledBy={titleId}>
      <div className="lp-container">
        <header className="lp-section__head lp-reveal">
          <p className="lp-eyebrow">{content.eyebrow}</p>
          <h2 id={titleId} className="lp-h2">
            {content.title}
          </h2>
          <p className="lp-lead">{content.intro}</p>
        </header>

        <ul className="lp-plans">
          {content.plans.map((plan, index) => (
            <li
              key={plan.id}
              className={`lp-plan${plan.featured ? ' lp-plan--featured' : ''} lp-reveal lp-reveal--delay-${Math.min(index, 3)}`}
            >
              <div className="lp-plan__head">
                <h3 className="lp-h3">{plan.name}</h3>
                <Badge variant={plan.status} label={plan.status === 'soon' ? content.soonLabel : badges.available} />
              </div>
              <p className="lp-plan__price">
                <span className="lp-plan__amount">{plan.price}</span>
                {plan.period ? <span className="lp-plan__period"> {plan.period}</span> : null}
              </p>
              <ul className="lp-plan__features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} strokeWidth={3} aria-hidden="true" className="lp-plan__check" />
                    {feature}
                  </li>
                ))}
              </ul>
              {plan.status === 'available' ? (
                <AcqLink href={plan.cta.href} className="lp-btn lp-btn--primary lp-plan__cta">
                  {plan.cta.label}
                </AcqLink>
              ) : (
                <NotifyLink plan={plan.id} href={plan.cta.href} label={plan.cta.label} />
              )}
            </li>
          ))}
        </ul>

        <ul className="lp-pricing__mentions lp-reveal">
          {content.mentions.map((mention) => (
            <li key={mention}>{mention}</li>
          ))}
        </ul>

        <div className="lp-reveal">
          <WaitlistForm content={waitlist} plans={waitlistPlans} lang={lang} />
        </div>
      </div>
    </RevealSection>
  )
}
