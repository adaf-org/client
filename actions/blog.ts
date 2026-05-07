import { ApiEndpoints, BlogData, BlogPageData, BlogPost, SupportedLocales } from "@/types"
import { api } from "@/lib/api.client"
import { getCacheTags } from "@/lib/contants"

export async function getBlogData(locale: SupportedLocales): Promise<BlogData> {
  const [pageData, posts] = await Promise.all([
    api.get<BlogPageData>(`${ApiEndpoints.CLIENT_BLOG}?locale=${locale}`, {
      tags: getCacheTags.blogPage(locale),
      revalidate: 3600,
    }),
    api.get<BlogPost[]>(`${ApiEndpoints.CLIENT_POST}?locale=${locale}`, {
      tags: getCacheTags.blogPosts(locale),
      revalidate: 600,
    }),
  ])

  return { pageData, posts }
}

export async function getBlogPostBySlug(
  slug: string,
  locale: SupportedLocales = SupportedLocales.EN
): Promise<BlogPost> {
  return await api.get<BlogPost>(
    `${ApiEndpoints.CLIENT_POST}/${slug}?locale=${locale}`,
    {
      tags: getCacheTags.blogPosts(locale),
      revalidate: 1800,
    }
  )
}

export async function getAllBlogPostSlugs(
  locale: SupportedLocales = SupportedLocales.EN
): Promise<string[]> {
  try {
    const posts = await api.get<BlogPost[]>(
      `${ApiEndpoints.CLIENT_POST}?locale=${locale}`,
      {
        tags: getCacheTags.blogPosts(locale),
        revalidate: 600,
      }
    )

    return (posts ?? [])
      .filter((post) => post.slug && typeof post.slug === "string")
      .map((post) => post.slug)
  } catch {
    return []
  }
}
