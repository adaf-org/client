export const dynamic = 'force-dynamic'

import { MetadataRoute } from 'next'
import { getAllBlogPostSlugs } from '@/actions/blog'
import { clientEnv } from '@/lib/env'
import { ROUTES_PAGES } from '@/lib/contants'
import { locales } from '@/lib/i18n'
import { PROJECTS } from '@/lib/projects'
import { href, localizePath } from '@/lib/routes'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = clientEnv.CLIENT_URL

  const staticPages = locales.flatMap((locale) =>
    Object.values(ROUTES_PAGES).map((route) => ({
      url: `${base}${localizePath(route, locale)}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: route === '/' ? 1 : 0.8,
    }))
  )

  const projectEntries = locales.flatMap((locale) =>
    PROJECTS.map((project) => ({
      url: `${base}${href(locale, 'projects', project.slug)}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  )

  const blogPostEntries = (
    await Promise.all(
      locales.map(async (locale) => {
        const slugs = await getAllBlogPostSlugs(locale)
        return slugs.map((slug) => ({
          url: `${base}${href(locale, 'news', slug)}`,
          lastModified: new Date(),
          changeFrequency: 'weekly' as const,
          priority: 0.6,
        }))
      })
    )
  ).flat()

  return [...staticPages, ...projectEntries, ...blogPostEntries]
}
