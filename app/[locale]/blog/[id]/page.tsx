import { Metadata } from "next"
import { notFound } from "next/navigation"
import { BlogDetail } from "@/components/blog"
import { getBlogPost, getAllBlogPostIds } from "@/actions"
import { SupportedLocales } from "@/types"

interface BlogDetailPageProps {
  params: Promise<{
    locale: string
    id: string
  }>
}

export async function generateStaticParams() {
  try {
    // Generate paths for all supported locales
    const paths: { locale: string; id: string }[] = []
    
    for (const locale of Object.values(SupportedLocales)) {
      const postIds = await getAllBlogPostIds(locale)
      const localePaths = postIds.map(id => ({
        locale,
        id: id.toString()
      }))
      paths.push(...localePaths)
    }
    
    return paths
  } catch (error) {
    console.error("Failed to generate static params for blog posts:", error)
    return []
  }
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { locale, id } = await params
  const postId = parseInt(id)
  
  if (isNaN(postId)) {
    return {
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found.",
    }
  }

  try {
    const post = await getBlogPost(postId, locale as SupportedLocales)
    
    return {
      title: post.title,
      description: post.description,
      openGraph: {
        title: post.title,
        description: post.description,
        type: "article",
        images: post.post_image ? [
          {
            url: post.post_image.url,
            alt: post.post_image.alt ?? post.title,
          }
        ] : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description: post.description,
        images: post.post_image ? [post.post_image.url] : undefined,
      },
    }
  } catch (error) {
    console.error(`Failed to generate metadata for blog post ${postId}:`, error)
    return {
      title: "Blog Post",
      description: "Read our latest insights and updates.",
    }
  }
}

export default async function BlogDetailPage({ params }: Readonly<BlogDetailPageProps>) {
  const { locale, id } = await params
  const postId = parseInt(id)

  // Validate locale
  if (!Object.values(SupportedLocales).includes(locale as SupportedLocales)) {
    notFound()
  }

  // Validate post ID
  if (isNaN(postId)) {
    notFound()
  }

  try {
    const post = await getBlogPost(postId, locale as SupportedLocales)
    
    return <BlogDetail post={post} />
  } catch (error) {
    console.error(`Failed to fetch blog post ${postId}:`, error)
    notFound()
  }
}

// ISR Configuration - Revalidate every 30 minutes (1800 seconds)
// Blog posts change less frequently than the main blog page
export const revalidate = 1800
