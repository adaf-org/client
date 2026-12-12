import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getGlobalPageData } from "@/actions"
import { GetInvolved } from "@/components/get-involved/GetInvolved"
import { orNotFound } from "@/lib/api.client"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { getDictionary } from "@/lib/dictionaries"
import { isLocale, localeStaticParams } from "@/lib/i18n"
import { isMailerEnabled } from "@/lib/mailer"
import { openOpportunities } from "@/lib/opportunities"
import { href } from "@/lib/routes"
import { buildLocaleAlternates, splitContacts } from "@/lib/utils"

// Rebuilt hourly, so an offer leaves the list (and its form closes) soon after its deadline.
export const revalidate = 3600

interface GetInvolvedPageProps {
  params: Promise<{ locale: string }>
}

export default async function GetInvolvedPage({ params }: Readonly<GetInvolvedPageProps>) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const [globalData, dict] = await Promise.all([orNotFound(getGlobalPageData(locale)), getDictionary(locale)])

  return (
    <GetInvolved
      dict={dict}
      locale={locale}
      opportunities={openOpportunities()}
      formEnabled={isMailerEnabled()}
      fallbackEmail={splitContacts(globalData.footer.contact_email)[0]}
    />
  )
}

export function generateStaticParams() {
  return localeStaticParams()
}

export async function generateMetadata({ params }: GetInvolvedPageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}

  const { engage } = await getDictionary(locale)
  const title = engage.meta_title
  const description = engage.meta_description

  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, "/get-involved"),
    openGraph: { title, description, type: "website", url: href(locale, "engage"), images: [DEFAULT_OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE.url] },
  }
}
