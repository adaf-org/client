import { notFound } from "next/navigation"
import { ProjectsIndex } from "@/components/projects/ProjectsIndex"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { getDictionary } from "@/lib/dictionaries"
import { isLocale, localeStaticParams, toLocale } from "@/lib/i18n"
import { localizePath } from "@/lib/routes"
import { buildLocaleAlternates } from "@/lib/utils"

interface ProjectsPageProps {
  params: Promise<{ locale: string }>
}

export default async function ProjectsPage({ params }: Readonly<ProjectsPageProps>) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const dict = await getDictionary(locale)
  return <ProjectsIndex dict={dict} locale={locale} />
}

export function generateStaticParams() {
  return localeStaticParams()
}

export async function generateMetadata({ params }: ProjectsPageProps) {
  const { locale } = await params
  const dict = await getDictionary(toLocale(locale))
  const title = `${dict.projects.title} - ADAF`
  const description = dict.projects.intro

  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, "/projects"),
    openGraph: {
      title,
      description,
      type: "website",
      url: localizePath("/projects", toLocale(locale)),
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE.url] },
  }
}
