// Forme commune des textes de la landing Genz (fr, en, ar).
// Les composants de components/landing/ ne contiennent aucun texte en dur : tout passe par ces objets.

export type LandingLang = 'fr' | 'en' | 'ar'

export type LandingLink = {
  label: string
  href: string
}

// Statut d'une fonction : chaque outil et chaque carte porte un badge.
export type LandingStatus = 'available' | 'soon'

export type LandingImage = {
  src: string
  alt: string
  width: number
  height: number
}

export type LandingFeatureCard = {
  title: string
  text: string
  status: LandingStatus
}

export type LandingProfile = {
  title: string
  text: string
}

// Les trois outils de Genz : un seul compte, trois sections sur l'accueil.
export type LandingModuleKey = 'brain' | 'connect' | 'media'

// Carte du rang « concept » : un outil, une phrase, pour qui.
export type LandingProductCard = {
  key: LandingModuleKey
  name: string
  tagline: string
  status: LandingStatus
  text: string
  points: string[]
  cta: LandingLink
}

// Étape d'un parcours (une capture, une commission, un dossier). Le ton colore l'étape :
// neutre, gain (ce qui t'est dû ou payé) ou perte (ce qui n'arrive pas au bout).
export type LandingFlowTone = 'neutral' | 'gain' | 'loss'

export type LandingFlowItem = {
  label: string
  detail: string
  tone: LandingFlowTone
}

// Section d'un outil : promesse, parcours, cartes, et une capture réelle quand il y en a une.
export type LandingModule = {
  id: string
  key: LandingModuleKey
  eyebrow: string
  status: LandingStatus
  title: string
  text: string
  cta: LandingLink
  flow: {
    label: string
    items: LandingFlowItem[]
    note: string
  }
  cardsLabel: string
  cards: LandingFeatureCard[]
  frame?: {
    windowTitle: string
    image: LandingImage
  }
}

export type LandingStartStep = {
  title: string
  text: string
  who: string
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
  suite: {
    id: string
    eyebrow: string
    title: string
    intro: string
    productsLabel: string
    products: LandingProductCard[]
  }
  modules: LandingModule[]
  start: {
    id: string
    eyebrow: string
    status: LandingStatus
    title: string
    intro: string
    steps: LandingStartStep[]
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

// Capture réelle de l'app (WebP), commune aux trois langues ; seul le texte alternatif change.
export const LANDING_IMAGES = {
  brain: { src: '/images/landing/app-cerveau.webp', width: 1600, height: 1270 },
} as const
