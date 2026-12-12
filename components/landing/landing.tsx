import '@/app/landing/landing.css'
import type { LandingContent } from '@/content/landing.types'
import { LandingNav } from './landing-nav'
import { Hero } from './hero'
import { BrainCanvas } from './brain-canvas'
import { Manifesto } from './manifesto'
import { HowItWorks } from './how-it-works'
import { PillarCapture } from './pillar-capture'
import { PillarAgents } from './pillar-agents'
import { ForOrchestrators } from './for-orchestrators'
import { Suite } from './suite'
import { Pricing } from './pricing'
import { Faq } from './faq'
import { FinalCta } from './final-cta'
import { LandingFooter } from './landing-footer'
import { StickyCta } from './sticky-cta'
import { ConsentBanner } from './consent-banner'
import { LegacyAnchorRedirect } from './legacy-anchor-redirect'
import { DocumentLang, LanguageRedirect } from './document-lang'

const MAIN_ID = 'contenu'

type LandingProps = {
  content: LandingContent
  // Classes des polices de la page (Bricolage + Source Sans en fr/en, Readex Pro en arabe),
  // déclarées dans chaque page pour que seules les polices utiles y soient préchargées.
  fontClassName: string
}

// Landing Genz-brain, identique pour les trois langues ; seul l'objet de contenu change.
export function Landing({ content, fontClassName }: LandingProps) {
  const languageTargets = Object.fromEntries(content.languages.map((item) => [item.lang, item.href]))
  return (
    <div
      data-theme="brain"
      data-lang={content.lang}
      lang={content.lang}
      dir={content.dir}
      className={`lp-root ${fontClassName}`}
    >
      <a href={`#${MAIN_ID}`} className="lp-skip">
        {content.a11y.skipToContent}
      </a>
      <DocumentLang lang={content.lang} dir={content.dir} />
      <LegacyAnchorRedirect target="/services" />
      {content.lang === 'fr' ? <LanguageRedirect targets={languageTargets} /> : null}
      <LandingNav
        nav={content.nav}
        a11y={content.a11y}
        languages={content.languages}
        lang={content.lang}
        homeHref={`#${content.hero.id}`}
      />

      <main id={MAIN_ID} tabIndex={-1}>
        {/* La scène 3D reste collée en fond pendant le hero et le manifeste, puis s'en va. */}
        <div className="lp-stage">
          <div className="lp-stage__canvas" aria-hidden="true">
            <BrainCanvas heroId={content.hero.id} manifestoId={content.manifesto.id} />
          </div>
          <Hero content={content.hero} />
          <Manifesto content={content.manifesto} />
        </div>

        <HowItWorks content={content.howItWorks} />
        <PillarCapture content={content.pillarCapture} badges={content.badges} />
        <PillarAgents content={content.pillarAgents} badges={content.badges} />
        <ForOrchestrators content={content.forOrchestrators} badges={content.badges} />
        <Suite content={content.suite} badges={content.badges} />
        <Pricing content={content.pricing} waitlist={content.waitlist} badges={content.badges} lang={content.lang} />
        <Faq content={content.faq} />
        <FinalCta content={content.finalCta} />
      </main>

      <LandingFooter content={content.footer} />
      <StickyCta link={content.stickyCta} />
      <ConsentBanner content={content.consent} />
    </div>
  )
}
