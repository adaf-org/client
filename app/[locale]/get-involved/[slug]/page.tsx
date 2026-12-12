import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getGlobalPageData } from "@/actions"
import { OpportunityDetail } from "@/components/get-involved/OpportunityDetail"
import { orNotFound } from "@/lib/api.client"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { getDictionary } from "@/lib/dictionaries"
import { clientEnv } from "@/lib/env"
import { isLocale, locales } from "@/lib/i18n"
import { isMailerEnabled } from "@/lib/mailer"
import { OPPORTUNITIES, isOpen, jobPostingJsonLd, opportunityBySlug } from "@/lib/opportunities"
import { href } from "@/lib/routes"
import { buildLocaleAlternates, splitContacts } from "@/lib/utils"

interface OpportunityPageProps {
  params: Promise<{ locale: string; slug: string }>
}

// Rebuilt hourly, so an offer leaves the list (and its form closes) soon after its deadline.
export const revalidate = 3600

// Only the opportunities listed in lib/opportunities.ts have a page.
export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((locale) => OPPORTUNITIES.map(({ slug }) => ({ locale, slug })))
}

export default async function OpportunityPage({ params }: Readonly<OpportunityPageProps>) {
  const { locale, slug } = await params
  const opportunity = opportunityBySlug(slug)
  if (!isLocale(locale) || !opportunity) notFound()

  const [globalData, dict] = await Promise.all([orNotFound(getGlobalPageData(locale)), getDictionary(locale)])
  const siteUrl = clientEnv.CLIENT_URL.replace(/\/$/, "")

  return (
    <OpportunityDetail
      opportunity={opportunity}
      dict={dict}
      locale={locale}
      formEnabled={isMailerEnabled()}
      fallbackEmail={splitContacts(globalData.footer.contact_email)[0]}
      jsonLd={jobPostingJsonLd(opportunity, locale, {
        pageUrl: siteUrl + href(locale, "engage", slug),
        siteUrl,
      })}
    />
  )
}

export async function generateMetadata({ params }: OpportunityPageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const opportunity = opportunityBySlug(slug)
  if (!isLocale(locale) || !opportunity) return {}

  // The layout's title template adds "| ADAF".
  const title = opportunity.title[locale]
  const description = opportunity.summary[locale]

  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, `/get-involved/${slug}`),
    // A closed offer stays reachable from old links, out of search results.
    ...(!isOpen(opportunity) && { robots: { index: false, follow: true } }),
    openGraph: { title, description, type: "website", url: href(locale, "engage", slug), images: [DEFAULT_OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE.url] },
  }
}
