export const dynamic = 'force-dynamic'

import { MetadataRoute } from 'next'
import { getAllBlogPostSlugs } from '@/actions/blog'
import { clientEnv } from '@/lib/env'
import { ROUTES_PAGES } from '@/lib/contants'
import { SupportedLocales } from '@/types'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = clientEnv.CLIENT_URL
  const locales = Object.values(SupportedLocales)

  const staticPages = locales.flatMap((locale) =>
    Object.values(ROUTES_PAGES).map((route) => ({
      url: `${base}/${locale}${route === '/' ? '' : route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: route === '/' ? 1 : 0.8,
    }))
  )

  const blogPostEntries = (
    await Promise.all(
      locales.map(async (locale) => {
        const slugs = await getAllBlogPostSlugs(locale)
        return slugs.map((slug) => ({
          url: `${base}/${locale}${ROUTES_PAGES.BLOG}/${slug}`,
          lastModified: new Date(),
          changeFrequency: 'weekly' as const,
          priority: 0.6,
        }))
      })
    )
  ).flat()

  return [...staticPages, ...blogPostEntries]
}
