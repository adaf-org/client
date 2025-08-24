import { getHomePageData } from "@/actions"
import { Home } from "@/components/home"
import { SupportedLocales } from "@/types"
import { notFound } from "next/navigation"

interface HomePageProps {
  params: Promise<{ locale: string }>
}

export default async function HomePage({ params }: Readonly<HomePageProps>) {
  const { locale } = await params

  if (!Object.values(SupportedLocales).includes(locale as SupportedLocales)) {
    notFound()
  }

  try {
    const homeData = await getHomePageData(locale)
    return <Home homeData={homeData} />
  } catch {
    notFound()
  }
}

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }]
}

export async function generateMetadata({ params }: HomePageProps) {
  const { locale } = await params

  const titles = {
    en: "ADAF - Empowering African Communities",
    fr: "ADAF - Autonomiser les Communautés Africaines",
  }

  const descriptions = {
    en: "Advancing African Development through Empowerment & Action. ADAF empowers communities across Africa through inclusive finance, training, and development.",
    fr: "Faire progresser le développement africain par l'autonomisation et l'action. ADAF autonomise les communautés à travers l'Afrique grâce à la finance inclusive, la formation et le développement.",
  }

  return {
    title: titles[locale as keyof typeof titles] ?? titles.en,
    description: descriptions[locale as keyof typeof descriptions] ?? descriptions.en,
  }
}
