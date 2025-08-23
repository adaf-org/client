import { ApiService } from "@/actions"
import { Partners } from "@/components/partners"
import { SupportedLocales } from "@/types"
import { notFound } from "next/navigation"

interface PartnersPageProps {
  params: Promise<{ locale: string }>
}

export default async function PartnersPage({ params }: Readonly<PartnersPageProps>) {
  const { locale } = await params

  if (!Object.values(SupportedLocales).includes(locale as SupportedLocales)) {
    notFound()
  }

  try {
    const partnersDataResponse = await ApiService.getPartnersData(locale)

    return <Partners partnersData={partnersDataResponse} />
  } catch (error) {
    console.error("Failed to fetch partners page data:", error)
    notFound()
  }
}

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }]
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

  return {
    title: titles[locale as keyof typeof titles] || titles.en,
    description: descriptions[locale as keyof typeof descriptions] || descriptions.en,
  }
}
