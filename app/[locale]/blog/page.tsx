import { Metadata } from "next"
import { notFound } from "next/navigation"
import { Blog } from "@/components/blog"
import { getBlogData } from "@/actions"
import { DEFAULT_OG_IMAGE } from "@/lib/contants"
import { buildLocaleAlternates } from "@/lib/utils"
import { orNotFound } from "@/lib/api.client"
import { isLocale, toLocale } from "@/lib/i18n"
import { getDictionary } from "@/lib/dictionaries"
import { localizePath } from "@/lib/routes"

interface BlogPageProps {
  params: Promise<{ locale: string }>
}

const FALLBACK_TITLE = "Blog"
const FALLBACK_DESCRIPTION = "Stay connected to Africa's grassroots development"

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { locale } = await params

  let title: string = FALLBACK_TITLE
  let description: string = FALLBACK_DESCRIPTION

  try {
    const blogData = await getBlogData(toLocale(locale))
    if (blogData?.pageData?.title) title = blogData.pageData.title
    if (blogData?.pageData?.description) description = blogData.pageData.description
  } catch (error) {
    console.error("Failed to generate blog metadata:", error)
  }

  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, "/blog"),
    openGraph: {
      title,
      description,
      type: "website",
      url: localizePath("/blog", toLocale(locale)),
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

export default async function BlogPage({ params }: Readonly<BlogPageProps>) {
  const { locale } = await params

  if (!isLocale(locale)) notFound()

  const [blogData, dict] = await Promise.all([orNotFound(getBlogData(locale)), getDictionary(locale)])

  if (!blogData?.pageData) {
    console.error("Blog data structure is invalid:", blogData)
    notFound()
  }

  return <Blog blogData={blogData} locale={locale} dict={dict} />
}

export const revalidate = 600
