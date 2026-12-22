import { getHomePageData } from "@/actions"
import { Home } from "@/components/home"
import { notFound } from "next/navigation"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { buildLocaleAlternates } from "@/lib/utils"
import { orNotFound } from "@/lib/api.client"
import { isLocale, localeStaticParams } from "@/lib/i18n"
import { getDictionary } from "@/lib/dictionaries"

interface HomePageProps {
  params: Promise<{ locale: string }>
}

export default async function HomePage({ params }: Readonly<HomePageProps>) {
  const { locale } = await params

  if (!isLocale(locale)) notFound()

  const [homeData, dict] = await Promise.all([orNotFound(getHomePageData(locale)), getDictionary(locale)])
  return <Home homeData={homeData} dict={dict} locale={locale} />
}

export function generateStaticParams() {
  return localeStaticParams()
}

export async function generateMetadata({ params }: HomePageProps) {
  const { locale } = await params

  const titles = {
    en: "ADAF - Empowering African Communities",
    fr: "ADAF - Un développement à visage humain, porté par les populations",
  }

  const descriptions = {
    en: "Advancing African Development through Empowerment & Action. ADAF empowers communities across Africa through inclusive finance, training, and development.",
    fr: "Depuis 1992, l'ADAF aide les populations du Cameroun à bâtir elles-mêmes leur développement : microfinance de proximité, coopératives agricoles, formation et recherche.",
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
