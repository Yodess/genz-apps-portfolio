import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/blog'
import { LANDING_ALTERNATES } from '@/lib/landing-metadata'

const SITE_URL = 'https://www.genz-apps.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()

  const blogRoutes = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Landing Genz-brain en trois langues, chacune avec ses équivalents (hreflang).
  const landingRoutes = (['fr', 'en', 'ar'] as const).map((lang) => ({
    url: LANDING_ALTERNATES[lang],
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: lang === 'fr' ? 1 : 0.9,
    alternates: { languages: { fr: LANDING_ALTERNATES.fr, en: LANDING_ALTERNATES.en, ar: LANDING_ALTERNATES.ar } },
  }))

  // Pages produit de la suite (français).
  const productRoutes = ['/connect', '/diag'].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  return [
    ...landingRoutes,
    ...productRoutes,
    {
      url: `${SITE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...blogRoutes,
  ]
}
