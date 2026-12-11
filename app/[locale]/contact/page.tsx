import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getGlobalPageData } from "@/actions"
import { Contact } from "@/components/contact"
import { orNotFound } from "@/lib/api.client"
import { isContactFormEnabled } from "@/lib/contact-delivery"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { getDictionary } from "@/lib/dictionaries"
import { isLocale, localeStaticParams } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { buildLocaleAlternates } from "@/lib/utils"

interface ContactPageProps {
  params: Promise<{ locale: string }>
}

export default async function ContactPage({ params }: Readonly<ContactPageProps>) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const [globalData, dict] = await Promise.all([orNotFound(getGlobalPageData(locale)), getDictionary(locale)])

  return <Contact footer={globalData.footer} dict={dict} locale={locale} formEnabled={isContactFormEnabled()} />
}

export function generateStaticParams() {
  return localeStaticParams()
}

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}

  const { contact } = await getDictionary(locale)
  const title = contact.meta_title
  const description = contact.meta_description

  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, "/contact"),
    openGraph: {
      title,
      description,
      type: "website",
      url: href(locale, "contact"),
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
