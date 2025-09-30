import { Metadata } from "next"
import { notFound } from "next/navigation"
import { BlogDetail } from "@/components/blog"
import { getBlogPost, getAllBlogPostIds, getBlogData } from "@/actions"
import { SupportedLocales } from "@/types"
import { getDictionary, mapToLocale } from "@/lib/dictionaries"

interface BlogDetailPageProps {
  params: Promise<{
    locale: string
    id: string
  }>
}

export async function generateStaticParams() {
  const paths: { locale: string; id: string }[] = []
  
  for (const locale of Object.values(SupportedLocales)) {
    try {
      const postIds = await getAllBlogPostIds(locale)
      const localePaths = postIds.map(id => ({
        locale,
        id: id.toString()
      }))
      paths.push(...localePaths)
    } catch {
      continue
    }
  }
  
  return paths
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
  } catch {
    return {
      title: "Blog Post",
      description: "Read our latest insights and updates.",
    }
  }
}

export default async function BlogDetailPage({ params }: Readonly<BlogDetailPageProps>) {
  const { locale, id } = await params
  const postId = parseInt(id)

  if (!Object.values(SupportedLocales).includes(locale as SupportedLocales)) {
    notFound()
  }
  if (isNaN(postId)) {
    notFound()
  }

  try {
    const [post, blogData, dict] = await Promise.all([
      getBlogPost(postId, locale as SupportedLocales),
      getBlogData(locale as SupportedLocales),
      getDictionary(mapToLocale(locale)),
    ])
    
    const allPosts = blogData?.posts?.posts ?? []
    
    return (
      <BlogDetail 
        post={post} 
        allPosts={allPosts}
        locale={locale}
        labels={{
          back: dict.common.back,
          author: dict.common.author,
          share_post: dict.common.share_post,
          share_post_link: dict.common.share_post_link,
          share_post_copied: dict.common.share_post_copied,
        }}
      />
    )
  } catch {
    notFound()
  }
}

export const revalidate = 1800
