import { notFound } from "next/navigation"
import { Impact } from "@/components/impact/Impact"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { getDictionary } from "@/lib/dictionaries"
import { isLocale, localeStaticParams, toLocale } from "@/lib/i18n"
import { localizePath } from "@/lib/routes"
import { buildLocaleAlternates } from "@/lib/utils"

interface ImpactPageProps {
  params: Promise<{ locale: string }>
}

export default async function ImpactPage({ params }: Readonly<ImpactPageProps>) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const dict = await getDictionary(locale)
  return <Impact dict={dict} locale={locale} />
}

export function generateStaticParams() {
  return localeStaticParams()
}

export async function generateMetadata({ params }: ImpactPageProps) {
  const { locale } = await params
  const dict = await getDictionary(toLocale(locale))
  const title = `${dict.impact.title} - ADAF`
  const description = dict.impact.intro

  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, "/impact"),
    openGraph: {
      title,
      description,
      type: "website",
      url: localizePath("/impact", toLocale(locale)),
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE.url] },
  }
}
