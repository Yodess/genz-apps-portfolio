import '@/app/landing/landing.css'
import { Check } from 'lucide-react'
import type { ProductPageContent } from '@/content/product.types'
import { AcqLink } from './acq-link'
import { Badge } from './badge'
import { ConsentBanner } from './consent-banner'
import { DocumentLang } from './document-lang'
import { FinalCta } from './final-cta'
import { LandingFooter } from './landing-footer'
import { LandingNav } from './landing-nav'
import { RevealSection } from './reveal-section'
import { StickyCta } from './sticky-cta'
import { WaitlistForm } from './waitlist-form'

const MAIN_ID = 'contenu'

type ProductPageProps = {
  content: ProductPageContent
  fontClassName: string
}

// Page d'un produit de la suite GenZ (/connect, /diag) : hero texte, pour qui, comment ça marche, où on en est,
// liste d'attente, appel final. Même thème et mêmes classes que la landing Genz-brain.
export function ProductPage({ content, fontClassName }: ProductPageProps) {
  const heroTitleId = `${content.hero.id}-titre`
  const forWhoTitleId = `${content.forWho.id}-titre`
  const howTitleId = `${content.how.id}-titre`
  const stateTitleId = `${content.state.id}-titre`
  return (
    <div data-theme="brain" data-lang={content.lang} lang={content.lang} dir={content.dir} className={`lp-root ${fontClassName}`}>
      <a href={`#${MAIN_ID}`} className="lp-skip">
        {content.a11y.skipToContent}
      </a>
      <DocumentLang lang={content.lang} dir={content.dir} />
      <LandingNav nav={content.nav} a11y={content.a11y} languages={content.languages} lang={content.lang} homeHref="/" />

      <main id={MAIN_ID} tabIndex={-1}>
        <section id={content.hero.id} className="lp-hero lp-hero--product" aria-labelledby={heroTitleId}>
          <div className="lp-container">
            <div className="lp-hero__copy">
              <p className="lp-hero__eyebrow">
                <span className="lp-hero__eyebrow-dot" aria-hidden="true" />
                {content.hero.eyebrow}
                <Badge variant={content.status} label={content.badges[content.status]} />
              </p>
              <h1 id={heroTitleId} className="lp-hero__title">
                <span className="lp-hero__title-lead">{content.hero.titleLead}</span>{' '}
                <span className="lp-hero__title-accent">{content.hero.titleAccent}</span>
              </h1>
              <p className="lp-hero__subtitle">{content.hero.subtitle}</p>
              <div className="lp-hero__actions">
                <AcqLink href={content.hero.primaryCta.href} className="lp-btn lp-btn--primary">
                  {content.hero.primaryCta.label}
                </AcqLink>
                <a href={content.hero.secondaryCta.href} className="lp-btn lp-btn--ghost">
                  {content.hero.secondaryCta.label}
                </a>
              </div>
              <p className="lp-hero__reassurance">{content.hero.reassurance}</p>
              <ul className="lp-hero__checks">
                {content.hero.checks.map((check) => (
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

        <RevealSection id={content.forWho.id} className="lp-section" labelledBy={forWhoTitleId}>
          <div className="lp-container">
            <header className="lp-section__head lp-reveal">
              <p className="lp-eyebrow">{content.forWho.eyebrow}</p>
              <h2 id={forWhoTitleId} className="lp-h2">
                {content.forWho.title}
              </h2>
              <p className="lp-lead">{content.forWho.text}</p>
            </header>
            <ul className="lp-cards lp-cards--three" aria-label={content.forWho.profilesLabel}>
              {content.forWho.profiles.map((profile, index) => (
                <li key={profile.title} className={`lp-card lp-reveal lp-reveal--delay-${Math.min(index, 2)}`}>
                  <h3 className="lp-h3">{profile.title}</h3>
                  <p className="lp-card__text">{profile.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </RevealSection>

        <RevealSection id={content.how.id} className="lp-section" labelledBy={howTitleId}>
          <div className="lp-container">
            <header className="lp-section__head lp-reveal">
              <p className="lp-eyebrow">{content.how.eyebrow}</p>
              <h2 id={howTitleId} className="lp-h2">
                {content.how.title}
              </h2>
              <p className="lp-lead">{content.how.intro}</p>
            </header>
            <ol className="lp-product-steps">
              {content.how.steps.map((step, index) => (
                <li key={step.title} className={`lp-reveal lp-reveal--delay-${Math.min(index, 2)}`}>
                  <h3 className="lp-h3">{step.title}</h3>
                  <p className="lp-card__text">{step.text}</p>
                  <span className="lp-step__who">{step.who}</span>
                </li>
              ))}
            </ol>
          </div>
        </RevealSection>

        <RevealSection id={content.state.id} className="lp-section" labelledBy={stateTitleId}>
          <div className="lp-container">
            <header className="lp-section__head lp-reveal">
              <p className="lp-eyebrow">{content.state.eyebrow}</p>
              <h2 id={stateTitleId} className="lp-h2">
                {content.state.title}
              </h2>
              <p className="lp-lead">{content.state.intro}</p>
            </header>
            <ul className="lp-state lp-reveal" aria-label={content.state.columnsLabel}>
              {content.state.columns.map((column, index) => (
                <li key={`${column.status}-${index}`} className="lp-state__col">
                  <p className="lp-timeline__when">
                    <Badge variant={column.status} label={content.badges[column.status]} />
                    {column.season ? <span className="lp-timeline__season">{column.season}</span> : null}
                  </p>
                  <ul className="lp-state__items">
                    {column.items.map((item) => (
                      <li key={item.label}>
                        {item.label}
                        {item.detail ? <span className="lp-state__detail"> {item.detail}</span> : null}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <div className="lp-product-waitlist lp-reveal lp-reveal--delay-1">
              <WaitlistForm content={content.waitlist} plans={content.plans} lang={content.lang} />
            </div>
          </div>
        </RevealSection>

        <FinalCta content={content.finalCta} />
      </main>

      <LandingFooter content={content.footer} />
      <StickyCta link={content.stickyCta} />
      <ConsentBanner content={content.consent} />
    </div>
  )
}
