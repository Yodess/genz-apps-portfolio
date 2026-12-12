import type { Metadata, Viewport } from 'next'
import type { LandingContent } from '@/content/landing.types'
import type { ProductPageContent } from '@/content/product.types'

export const SITE_URL = 'https://www.genz-apps.com'

const absolute = (path: string) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`)

// hreflang des trois langues + x-default (français, à la racine).
export const LANDING_ALTERNATES = {
  fr: absolute('/'),
  en: absolute('/en'),
  ar: absolute('/ar'),
  'x-default': absolute('/'),
}

const LOCALES = { fr: 'fr_FR', en: 'en_US', ar: 'ar_AR' } as const

// Métadonnées d'une page de landing : titre, description, Open Graph, Twitter, canonique et hreflang.
export function landingMetadata(content: LandingContent): Metadata {
  const url = absolute(content.path)
  const { title, description, siteName } = content.meta
  return {
    title: { absolute: title },
    description,
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: 'website',
      locale: content.meta.locale,
      alternateLocale: Object.entries(LOCALES)
        .filter(([lang]) => lang !== content.lang)
        .map(([, locale]) => locale),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      canonical: url,
      languages: LANDING_ALTERNATES,
    },
  }
}

// Métadonnées d'une page produit (/connect, /diag) : une seule langue, canonique, Open Graph, Twitter.
export function productMetadata(content: ProductPageContent): Metadata {
  const url = absolute(content.path)
  const { title, description, siteName } = content.meta
  return {
    title: { absolute: title },
    description,
    openGraph: { title, description, url, siteName, type: 'website', locale: content.meta.locale },
    twitter: { card: 'summary_large_image', title, description },
    alternates: { canonical: url },
  }
}

export const landingViewport: Viewport = {
  themeColor: '#070b12',
}
