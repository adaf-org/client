export const dynamic = 'force-dynamic'

import { MetadataRoute } from 'next'
import { getAllBlogPostSlugs } from '@/actions/blog'
import { clientEnv } from '@/lib/env'
import { ROUTES_PAGES } from '@/lib/contants'
import { locales } from '@/lib/i18n'
import { DONATE, isDonateOpen } from '@/lib/donate-content'
import { LEGAL_REVIEW, publishedLegalKeys } from '@/lib/legal-content'
import { openOpportunities } from '@/lib/opportunities'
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

  // Open offers only: a closed one keeps its page but leaves search results.
  const opportunityEntries = locales.flatMap((locale) =>
    openOpportunities().map((opportunity) => ({
      url: `${base}${href(locale, 'engage', opportunity.slug)}`,
      lastModified: new Date(`${opportunity.publishedOn}T00:00:00Z`),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }))
  )

  // Legal pages join the sitemap once ADAF has validated them (drafts are noindex).
  const legalEntries = locales.flatMap((locale) =>
    publishedLegalKeys().map((key) => {
      const { updatedOn } = LEGAL_REVIEW[key]
      return {
        url: `${base}${href(locale, key)}`,
        lastModified: updatedOn ? new Date(`${updatedOn}T00:00:00Z`) : new Date(),
        changeFrequency: 'yearly' as const,
        priority: 0.2,
      }
    })
  )

  // Faire un don: only once ADAF's payment details are in (404 until then).
  const donateEntries = isDonateOpen()
    ? locales.map((locale) => ({
        url: `${base}${href(locale, 'donate')}`,
        lastModified: new Date(`${DONATE.lastVerifiedAt}T00:00:00Z`),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      }))
    : []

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

  return [
    ...staticPages,
    ...donateEntries,
    ...projectEntries,
    ...opportunityEntries,
    ...legalEntries,
    ...blogPostEntries,
  ]
}
