import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getGlobalPageData } from "@/actions"
import { Donate } from "@/components/donate/Donate"
import { orNotFound } from "@/lib/api.client"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { getDictionary } from "@/lib/dictionaries"
import { donatePageContent } from "@/lib/donate-content"
import { isLocale, localeStaticParams } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { buildLocaleAlternates, splitContacts } from "@/lib/utils"

interface DonatePageProps {
  params: Promise<{ locale: string }>
}

/** 404 in production until ADAF's payment details are in (see lib/donate-content.ts). */
export default async function DonatePage({ params }: Readonly<DonatePageProps>) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const page = donatePageContent()
  if (!page) notFound()

  const [globalData, dict] = await Promise.all([orNotFound(getGlobalPageData(locale)), getDictionary(locale)])

  return (
    <Donate
      dict={dict}
      locale={locale}
      content={page.content}
      email={splitContacts(globalData.footer.contact_email)[0]}
      phone={splitContacts(globalData.footer.contact_phone)[0]}
    />
  )
}

export function generateStaticParams() {
  return localeStaticParams()
}

export async function generateMetadata({ params }: DonatePageProps): Promise<Metadata> {
  const { locale } = await params
  const page = donatePageContent()
  if (!isLocale(locale) || !page) return {}

  const { donate } = await getDictionary(locale)
  const title = donate.meta_title
  const description = donate.meta_description

  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, "/donate"),
    ...(page.preview && { robots: { index: false, follow: false } }),
    openGraph: {
      title,
      description,
      type: "website",
      url: href(locale, "donate"),
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  }
}
