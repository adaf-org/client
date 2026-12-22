import { notFound } from "next/navigation"
import { ProjectDetail } from "@/components/projects/ProjectDetail"
import { getDictionary } from "@/lib/dictionaries"
import { isLocale, locales, toLocale } from "@/lib/i18n"
import { PROJECTS, projectBySlug, projectName } from "@/lib/projects"
import { localizePath } from "@/lib/routes"
import { buildLocaleAlternates } from "@/lib/utils"

interface ProjectPageProps {
  params: Promise<{ locale: string; slug: string }>
}

export const dynamicParams = false

export default async function ProjectPage({ params }: Readonly<ProjectPageProps>) {
  const { locale, slug } = await params
  const project = projectBySlug(slug)
  if (!isLocale(locale) || !project) notFound()

  const dict = await getDictionary(locale)
  return <ProjectDetail project={project} dict={dict} locale={locale} />
}

export function generateStaticParams() {
  return locales.flatMap((locale) => PROJECTS.map((project) => ({ locale, slug: project.slug })))
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { locale, slug } = await params
  const project = projectBySlug(slug)
  if (!project) return {}

  const lang = toLocale(locale)
  const title = [projectName(project, lang), project.fullName?.[lang], "ADAF"].filter(Boolean).join(" - ")
  const description = project.summary[lang]
  const path = `/projects/${project.slug}`
  const image = { url: project.photos[0].src, width: 1600, height: 1067, alt: project.photos[0].alt[lang] }

  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, path),
    openGraph: { title, description, type: "website", url: localizePath(path, lang), images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  }
}
