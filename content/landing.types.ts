// Forme commune des textes de la landing Genz-brain (fr, en, ar).
// Les composants de components/landing/ ne contiennent aucun texte en dur : tout passe par ces objets.

export type LandingLang = 'fr' | 'en' | 'ar'

export type LandingLink = {
  label: string
  href: string
}

// Statut d'une fonction : chaque fonction des sections 4 à 6 porte un badge.
export type LandingStatus = 'available' | 'soon'

export type LandingImage = {
  src: string
  alt: string
  width: number
  height: number
}

export type LandingStep = {
  title: string
  text: string
  who: string
  windowTitle: string
  image: LandingImage
}

export type LandingFeatureCard = {
  title: string
  text: string
  status: LandingStatus
}

export type LandingAgentCard = {
  name: string
  // Rôle structurel (couleur de l'avatar), indépendant du texte affiché.
  role: 'system' | 'example' | 'connector'
  kind?: string
  status: LandingStatus
  text: string
  quote?: boolean
}

export type LandingTimelineColumn = {
  status: LandingStatus
  season?: string
  items: Array<{ label: string; detail?: string }>
}

export type LandingProfile = {
  title: string
  text: string
}

// Les trois produits de la suite GenZ (section « Produits » de l'accueil et pages /connect, /diag).
export type LandingProductKey = 'brain' | 'connect' | 'diag'

export type LandingProductCard = {
  key: LandingProductKey
  name: string
  tagline: string
  status: LandingStatus
  text: string
  points: string[]
  cta: LandingLink
}

// Valeurs d'offre envoyées à /api/waitlist de Genz-brain (stockées telles quelles) : offres Genz-brain, puis les deux
// autres produits de la suite pour leurs pages /connect et /diag.
export type LandingPlanId = 'decouverte' | 'starter' | 'pro' | 'incubateur' | 'connect' | 'diag'

export type LandingPlan = {
  id: LandingPlanId
  name: string
  price: string
  period?: string
  status: LandingStatus
  featured?: boolean
  features: string[]
  // Découverte : lien vers l'app ; offres « Bientôt » : bouton vers la liste d'attente.
  cta: LandingLink
}

export type LandingQuestion = {
  question: string
  answer: string
}

export type LandingLanguageLink = {
  lang: LandingLang
  label: string
  name: string
  href: string
}

export type LandingContent = {
  lang: LandingLang
  dir: 'ltr' | 'rtl'
  path: string
  meta: {
    title: string
    description: string
    siteName: string
    locale: string
  }
  a11y: {
    skipToContent: string
    homeLink: string
    mainNav: string
    openMenu: string
    closeMenu: string
    languageNav: string
  }
  languages: LandingLanguageLink[]
  nav: {
    brand: string
    links: LandingLink[]
    cta: LandingLink
  }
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
  manifesto: {
    id: string
    lineOne: string
    lineTwo: string
    paragraph: string
  }
  badges: Record<LandingStatus, string>
  howItWorks: {
    id: string
    eyebrow: string
    title: string
    intro: string
    steps: LandingStep[]
  }
  pillarCapture: {
    id: string
    eyebrow: string
    status: LandingStatus
    title: string
    text: string
    cards: LandingFeatureCard[]
    note: {
      label: string
      windowTitle: string
      meta: string
      chips: string[]
      title: string
      keysHeading: string
      keys: string[]
      ideasHeading: string
      ideas: Array<{ text: string; link: string }>
    }
  }
  pillarAgents: {
    id: string
    eyebrow: string
    title: string
    text: string
    cards: LandingAgentCard[]
    footnote: string
  }
  forOrchestrators: {
    id: string
    eyebrow: string
    title: string
    text: string
    phone: LandingImage
    timelineLabel: string
    timeline: LandingTimelineColumn[]
    profilesLabel: string
    profiles: LandingProfile[]
  }
  suite: {
    id: string
    eyebrow: string
    title: string
    intro: string
    productsLabel: string
    products: LandingProductCard[]
  }
  pricing: {
    id: string
    eyebrow: string
    title: string
    intro: string
    soonLabel: string
    plans: LandingPlan[]
    mentions: string[]
  }
  waitlist: {
    id: string
    title: string
    text: string
    emailLabel: string
    emailPlaceholder: string
    planLabel: string
    defaultPlan: LandingPlanId
    submit: string
    success: string
    errorPrefix: string
    errors: {
      badEmail: string
      tooMany: string
      network: string
    }
  }
  faq: {
    id: string
    title: string
    privacy: LandingProfile[]
    questions: LandingQuestion[]
  }
  finalCta: {
    id: string
    word: string
    text: string
    primary: LandingLink
    secondary: LandingLink
  }
  footer: {
    tagline: string
    navLabel: string
    links: Array<LandingLink & { external?: boolean }>
    consentReset: string
  }
  consent: {
    label: string
    text: string
    more: LandingLink
    accept: string
    refuse: string
  }
  stickyCta: LandingLink
}

// Sélecteur de langue : mêmes liens sur les trois pages (libellé court + nom complet pour les lecteurs d'écran).
export const LANDING_LANGUAGES: LandingLanguageLink[] = [
  { lang: 'fr', label: 'FR', name: 'Français', href: '/' },
  { lang: 'en', label: 'EN', name: 'English', href: '/en' },
  { lang: 'ar', label: 'AR', name: 'العربية', href: '/ar' },
]

// Images des captures (WebP), communes aux trois langues ; seuls les textes alternatifs changent.
export const LANDING_IMAGES = {
  capture: { src: '/images/landing/app-capture.webp', width: 1600, height: 734 },
  note: { src: '/images/landing/app-note.webp', width: 1600, height: 950 },
  brain: { src: '/images/landing/app-cerveau.webp', width: 1600, height: 1270 },
  brainMobile: { src: '/images/landing/app-cerveau-mobile.webp', width: 780, height: 1688 },
} as const
