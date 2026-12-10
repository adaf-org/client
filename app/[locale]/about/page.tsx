import { getAboutPageData } from "@/actions"
import { About } from "@/components/about"
import { SupportedLocales } from "@/types"
import { notFound } from "next/navigation"
import { getDictionary, mapToLocale } from "@/lib/dictionaries"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { buildLocaleAlternates } from "@/lib/utils"
import { orNotFound } from "@/lib/api.client"

interface AboutPageProps {
  params: Promise<{ locale: string }>
}

export default async function AboutPage({ params }: Readonly<AboutPageProps>) {
  const { locale } = await params

  if (!Object.values(SupportedLocales).includes(locale as SupportedLocales)) {
    notFound()
  }

  const [aboutData, dict] = await Promise.all([
    orNotFound(getAboutPageData(locale)),
    getDictionary(mapToLocale(locale)),
  ])
  return <About aboutData={aboutData} dict={dict} />
}

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }]
}

export async function generateMetadata({ params }: AboutPageProps) {
  const { locale } = await params

  const titles = {
    en: "About ADAF - Our Mission & Vision",
    fr: "À propos d'ADAF - Notre Mission et Vision",
  }

  const descriptions = {
    en: "Learn about ADAF's mission to empower African communities through sustainable development, inclusive finance, and grassroots innovation.",
    fr: "Découvrez la mission d'ADAF d'autonomiser les communautés africaines grâce au développement durable, à la finance inclusive et à l'innovation communautaire.",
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
      url: `/${locale}/about`,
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
