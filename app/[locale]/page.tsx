import { getHomePageData } from "@/actions"
import { Home } from "@/components/home"
import { SupportedLocales } from "@/types"
import { notFound } from "next/navigation"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { buildLocaleAlternates } from "@/lib/utils"
import { orNotFound } from "@/lib/api.client"

interface HomePageProps {
  params: Promise<{ locale: string }>
}

export default async function HomePage({ params }: Readonly<HomePageProps>) {
  const { locale } = await params

  if (!Object.values(SupportedLocales).includes(locale as SupportedLocales)) {
    notFound()
  }

  const homeData = await orNotFound(getHomePageData(locale))
  return <Home homeData={homeData} />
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

  const title = titles[locale as keyof typeof titles] ?? titles.en
  const description = descriptions[locale as keyof typeof descriptions] ?? descriptions.en

  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale),
    openGraph: {
      title,
      description,
      type: "website",
      url: `/${locale}`,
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
