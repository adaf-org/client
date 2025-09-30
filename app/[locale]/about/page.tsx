import { getAboutPageData } from "@/actions"
import { About } from "@/components/about"
import { SupportedLocales } from "@/types"
import { notFound } from "next/navigation"
import { getDictionary, mapToLocale } from "@/lib/dictionaries"

interface AboutPageProps {
  params: Promise<{ locale: string }>
}

export default async function AboutPage({ params }: Readonly<AboutPageProps>) {
  const { locale } = await params

  if (!Object.values(SupportedLocales).includes(locale as SupportedLocales)) {
    notFound()
  }

  try {
    const [aboutData, dict] = await Promise.all([
      getAboutPageData(locale),
      getDictionary(mapToLocale(locale)),
    ])
    return <About aboutData={aboutData} dict={dict} />
  } catch {
    notFound()
  }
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

  return {
    title: titles[locale as keyof typeof titles] ?? titles.en,
    description: descriptions[locale as keyof typeof descriptions] ?? descriptions.en,
  }
}
