import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { getDictionary } from "@/lib/dictionaries"
import { isLocale, localeStaticParams } from "@/lib/i18n"
import { LEGAL, isLegalDraft, type LegalKey } from "@/lib/legal-content"
import { ROUTES, href } from "@/lib/routes"
import { buildLocaleAlternates } from "@/lib/utils"
import { LegalPage } from "./LegalPage"

interface LegalRouteProps {
  params: Promise<{ locale: string }>
}

/**
 * Page, metadata and static params of one legal document, shared by the
 * app/[locale]/<folder>/page.tsx files of the legal documents. Drafts stay out of search engines.
 */
export function legalRoute(docKey: LegalKey) {
  async function Page({ params }: Readonly<LegalRouteProps>) {
    const { locale } = await params
    if (!isLocale(locale)) notFound()
    return <LegalPage docKey={docKey} locale={locale} dict={await getDictionary(locale)} />
  }

  async function generateMetadata({ params }: LegalRouteProps): Promise<Metadata> {
    const { locale } = await params
    if (!isLocale(locale)) return {}
    const { title, description } = LEGAL[locale][docKey]
    return {
      title,
      description,
      alternates: buildLocaleAlternates(locale, `/${ROUTES[docKey].folder}`),
      ...(isLegalDraft(docKey) && { robots: { index: false, follow: true } }),
      openGraph: { title, description, type: "website", url: href(locale, docKey), images: [DEFAULT_OG_IMAGE] },
    }
  }

  return { Page, generateMetadata, generateStaticParams: localeStaticParams }
}
