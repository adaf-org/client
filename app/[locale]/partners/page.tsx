import { getPartnersPageData } from "@/actions"
import { Partners } from "@/components/partners"
import { notFound } from "next/navigation"
import { getDictionary } from "@/lib/dictionaries"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { buildLocaleAlternates } from "@/lib/utils"
import { orNotFound } from "@/lib/api.client"
import { isLocale, localeStaticParams, toLocale } from "@/lib/i18n"
import { localizePath } from "@/lib/routes"

interface PartnersPageProps {
  params: Promise<{ locale: string }>
}

export default async function PartnersPage({ params }: Readonly<PartnersPageProps>) {
  const { locale } = await params

  if (!isLocale(locale)) notFound()

  const [partnersData, dict] = await Promise.all([
    orNotFound(getPartnersPageData(locale)),
    getDictionary(locale),
  ])
  return <Partners partnersData={partnersData} dict={dict} locale={locale} />
}

export function generateStaticParams() {
  return localeStaticParams()
}

export async function generateMetadata({ params }: PartnersPageProps) {
  const { locale } = await params

  const titles = {
    en: "Our Partners - ADAF Collaborations",
    fr: "Nos Partenaires - Collaborations ADAF",
  }

  const descriptions = {
    en: "Discover ADAF's strategic partnerships and collaborations that help us empower African communities through innovative solutions.",
    fr: "Découvrez les partenariats stratégiques et collaborations d'ADAF qui nous aident à autonomiser les communautés africaines grâce à des solutions innovantes.",
  }

  const title = titles[locale as keyof typeof titles] ?? titles.en
  const description = descriptions[locale as keyof typeof descriptions] ?? descriptions.en

  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, "/partners"),
    openGraph: {
      title,
      description,
      type: "website",
      url: localizePath("/partners", toLocale(locale)),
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
