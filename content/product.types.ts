// Forme des pages produit de la suite GenZ (/connect, /diag). Mêmes briques que la landing : navigation, badges,
// liste d'attente, pied de page, consentement ; pas de scène 3D. Les composants n'ont aucun texte en dur.
import type {
  LandingContent,
  LandingLang,
  LandingLink,
  LandingPlanId,
  LandingProductKey,
  LandingProfile,
  LandingStatus,
  LandingTimelineColumn,
} from './landing.types'

export type ProductStep = {
  title: string
  text: string
  who: string
}

export type ProductPageContent = {
  lang: LandingLang
  dir: 'ltr' | 'rtl'
  path: string
  key: LandingProductKey
  status: LandingStatus
  meta: LandingContent['meta']
  a11y: LandingContent['a11y']
  languages: LandingContent['languages']
  nav: LandingContent['nav']
  badges: LandingContent['badges']
  hero: {
    id: string
    eyebrow: string
    titleLead: string
    titleAccent: string
    subtitle: string
    primaryCta: LandingLink
    secondaryCta: LandingLink
    reassurance: string
    checks: string[]
  }
  forWho: {
    id: string
    eyebrow: string
    title: string
    text: string
    profilesLabel: string
    profiles: LandingProfile[]
  }
  how: {
    id: string
    eyebrow: string
    title: string
    intro: string
    steps: ProductStep[]
  }
  state: {
    id: string
    eyebrow: string
    title: string
    intro: string
    columnsLabel: string
    columns: LandingTimelineColumn[]
  }
  waitlist: LandingContent['waitlist']
  plans: Array<{ id: LandingPlanId; name: string }>
  finalCta: LandingContent['finalCta']
  footer: LandingContent['footer']
  consent: LandingContent['consent']
  stickyCta: LandingLink
}
