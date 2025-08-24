import { ApiEndpoints, BlogData, SupportedLocales } from "@/types"
import { apiClient } from "@/lib/axios"

export async function getBlogData(locale: SupportedLocales): Promise<BlogData | null> {
  try {
    const response = await apiClient.get<BlogData>(`${ApiEndpoints.CLIENT_BLOG}?locale=${locale}`)
    return response.data
  } catch (error) {
    console.error(`Failed to fetch blog data for locale ${locale}:`, error)
    return null
  }
}

export async function getBlogPost(id: number, locale: SupportedLocales = SupportedLocales.EN) {
  try {
    const blogData = await getBlogData(locale)
    
    if (!blogData?.posts?.posts) {
      throw new Error(`No blog data available for locale ${locale}`)
    }
    
    const post = blogData.posts.posts.find(post => post.id === id)
    
    if (!post) {
      throw new Error(`Blog post with id ${id} not found`)
    }
    
    return post
  } catch (error) {
    console.error(`Failed to fetch blog post ${id}:`, error)
    throw new Error(`Failed to fetch blog post ${id}`)
  }
}

export async function getAllBlogPostIds(locale: SupportedLocales = SupportedLocales.EN): Promise<number[]> {
  try {
    const blogData = await getBlogData(locale)
    
    if (!blogData?.posts?.posts) {
      console.warn(`No blog data available for locale ${locale}, returning empty array`)
      return []
    }
    
    return blogData.posts.posts.map(post => post.id)
  } catch (error) {
    console.error("Failed to fetch blog post IDs:", error)
    return []
  }
}
