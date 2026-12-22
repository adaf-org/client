import { getAboutPageData } from "@/actions"
import { About } from "@/components/about"
import { notFound } from "next/navigation"
import { getDictionary } from "@/lib/dictionaries"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { buildLocaleAlternates } from "@/lib/utils"
import { orNotFound } from "@/lib/api.client"
import { isLocale, localeStaticParams, toLocale } from "@/lib/i18n"
import { localizePath } from "@/lib/routes"

interface AboutPageProps {
  params: Promise<{ locale: string }>
}

export default async function AboutPage({ params }: Readonly<AboutPageProps>) {
  const { locale } = await params

  if (!isLocale(locale)) notFound()

  const [aboutData, dict] = await Promise.all([
    orNotFound(getAboutPageData(locale)),
    getDictionary(locale),
  ])
  return <About aboutData={aboutData} dict={dict} locale={locale} />
}

export function generateStaticParams() {
  return localeStaticParams()
}

export async function generateMetadata({ params }: AboutPageProps) {
  const { locale } = await params

  const titles = {
    en: "About ADAF - Our Mission & Vision",
    fr: "À propos de l'ADAF : mission et vision",
  }

  const descriptions = {
    en: "Learn about ADAF's mission to empower African communities through sustainable development, inclusive finance, and grassroots innovation.",
    fr: "L'ADAF, association à but non lucratif basée à Yaoundé et fondée en 1992 : sa mission, sa vision, son histoire et ses organes de gestion.",
  }

  const title = titles[locale as keyof typeof titles] ?? titles.en
  const description = descriptions[locale as keyof typeof descriptions] ?? descriptions.en

  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, "/about"),
    openGraph: {
      title,
      description,
      type: "website",
      url: localizePath("/about", toLocale(locale)),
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
