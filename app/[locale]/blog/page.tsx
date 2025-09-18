import { Metadata } from "next"
import { notFound } from "next/navigation"
import { Blog } from "@/components/blog"
import { getBlogData } from "@/actions"
import { SupportedLocales } from "@/types"

interface BlogPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { locale } = await params
  
  try {
    const blogData = await getBlogData(locale as SupportedLocales)
    
    if (!blogData?.posts) {
      return {
        title: "Blog",
        description: "Stay connected to Africa's grassroots development",
      }
    }
    
    return {
      title: blogData.posts.title,
      description: blogData.posts.description,
      openGraph: {
        title: blogData.posts.title,
        description: blogData.posts.description,
        type: "website",
      },
    }
  } catch (error) {
    console.error("Failed to generate blog metadata:", error)
    return {
      title: "Blog",
      description: "Stay connected to Africa's grassroots development",
    }
  }
}

export default async function BlogPage({ params }: Readonly<BlogPageProps>) {
  const { locale } = await params

  // Validate locale
  if (!Object.values(SupportedLocales).includes(locale as SupportedLocales)) {
    notFound()
  }

  try {
    const blogData = await getBlogData(locale as SupportedLocales)
    
    if (!blogData?.posts) {
      console.error("Blog data structure is invalid:", blogData)
      notFound()
    }
    
    return <Blog blogData={blogData} locale={locale} />
  } catch (error) {
    console.error("Failed to fetch blog data:", error)
    notFound()
  }
}

// ISR Configuration - Revalidate every 10 minutes (600 seconds)
export const revalidate = 600
