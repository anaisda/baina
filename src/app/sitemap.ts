import { MetadataRoute } from 'next'

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://baina.dz'
const LOCALES = ['en', 'fr', 'ar']

const PAGES = [
  '',
  '/services',
  '/services/lims',
  '/services/hospital-management',
  '/services/document-management',
  '/services/automation-agents',
  '/services/rnd-service',
  '/services/consulting',
  '/services/software-development',
  '/services/ai-training',
  '/services/data-services',
  '/services/arabic-speech',
  '/solutions',
  '/industries',
  '/data',
  '/insights',
  '/about',
  '/contact',
  '/book',
  '/legal/privacy',
  '/legal/terms',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(page =>
    LOCALES.map(locale => ({
      url: `${BASE}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: page === '' ? 'weekly' : 'monthly' as const,
      priority: page === '' ? 1 : page.startsWith('/services') ? 0.8 : 0.6,
    }))
  )
}
