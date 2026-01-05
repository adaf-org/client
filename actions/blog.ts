import { ApiEndpoints, BlogData, SupportedLocales, BlogPost } from "@/types"
import { api } from "@/lib/api.client"
import { getCacheTags } from "@/lib/contants"

export async function getBlogData(locale: SupportedLocales): Promise<BlogData> {
  const url = `${ApiEndpoints.CLIENT_BLOG}?locale=${locale}`
  return await api.get<BlogData>(url, {
    tags: getCacheTags.blogPosts(locale),
    revalidate: 600,
  })
}

export async function getBlogPost(id: number, locale: SupportedLocales = SupportedLocales.EN): Promise<BlogPost> {
  const blogData = await getBlogData(locale)
  
  if (!blogData?.posts?.posts) {
    throw new Error(`No blog data available for locale ${locale}`)
  }
  
  const post = blogData.posts.posts.find(post => post.id === id)
  
  if (!post) {
    throw new Error(`Blog post with id ${id} not found`)
  }
  
  return post
}

export async function getBlogPostBySlug(slug: string, locale: SupportedLocales = SupportedLocales.EN): Promise<BlogPost> {
  const blogData = await getBlogData(locale)
  
  if (!blogData?.posts?.posts) {
    throw new Error(`No blog data available for locale ${locale}`)
  }
  
  const post = blogData.posts.posts.find(post => post.slug === slug)
  
  if (!post) {
    throw new Error(`Blog post with slug ${slug} not found`)
  }
  
  return post
}

export async function getAllBlogPostIds(locale: SupportedLocales = SupportedLocales.EN): Promise<number[]> {
  const blogData = await getBlogData(locale)
  
  if (!blogData?.posts?.posts) {
    return []
  }
  
  return blogData.posts.posts.map(post => post.id)
}

export async function getAllBlogPostSlugs(locale: SupportedLocales = SupportedLocales.EN): Promise<string[]> {
  const blogData = await getBlogData(locale)
  
  if (!blogData?.posts?.posts) {
    return []
  }
  
  return blogData.posts.posts
    .filter(post => post.slug && typeof post.slug === 'string')
    .map(post => post.slug)
}
