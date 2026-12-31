import { ApiEndpoints, BlogData, BlogPageData, BlogPost } from "@/types"
import { defaultLocale, type Locale } from "@/lib/i18n"
import { api } from "@/lib/api.client"
import { getCacheTags } from "@/lib/contants"
import { withArticlePhoto } from "@/lib/news-photos"

/**
 * Local review of unpublished articles: with NEWS_PREVIEW_DRAFTS=1 in
 * .env.local, the site run on this PC (`next dev`, or the local build shared
 * over a tunnel) lists the CMS drafts as if they were published. Never on
 * Vercel (it sets VERCEL), whatever the variable says.
 */
const previewDrafts = process.env.NEWS_PREVIEW_DRAFTS === "1" && !process.env.VERCEL

/** A post as Strapi's standard REST API sends it (the /clean route sends BlogPost). */
interface RestPost {
  slug: string
  title: string
  description: string
  tag: string
  author_name: string
  post_content: string
  createdAt: string | null
  publishedAt: string | null
  post_image?: { url: string; alternativeText: string | null } | null
  author_image?: { url: string; alternativeText: string | null } | null
}

function fromRest(post: RestPost, index: number): BlogPost {
  const asset = (image: RestPost["post_image"]) => (image?.url ? { url: image.url, alt: image.alternativeText } : null)
  return {
    id: index + 1,
    slug: post.slug,
    title: post.title,
    description: post.description,
    tag: post.tag,
    author_name: post.author_name,
    author_image: asset(post.author_image),
    post_image: asset(post.post_image),
    post_content: post.post_content,
    published_at: post.publishedAt,
    created_at: post.createdAt,
  }
}

async function draftPosts(locale: Locale): Promise<BlogPost[]> {
  const response = await api.get<{ data: RestPost[] }>(
    `/api/client-posts?locale=${locale}&status=draft&populate=*&sort=createdAt:desc&pagination[pageSize]=100`,
  )
  return response.data.map(fromRest)
}

export async function getBlogData(locale: Locale): Promise<BlogData> {
  const [pageData, posts] = await Promise.all([
    api.get<BlogPageData>(`${ApiEndpoints.CLIENT_BLOG}?locale=${locale}`, {
      tags: getCacheTags.blogPage(locale),
      revalidate: 3600,
    }),
    previewDrafts
      ? draftPosts(locale)
      : api.get<BlogPost[]>(`${ApiEndpoints.CLIENT_POST}?locale=${locale}`, {
          tags: getCacheTags.blogPosts(locale),
          revalidate: 600,
        }),
  ])

  return { pageData, posts: posts?.map((post) => withArticlePhoto(post, locale)) ?? posts }
}

export async function getBlogPostBySlug(
  slug: string,
  locale: Locale = defaultLocale
): Promise<BlogPost> {
  if (previewDrafts) {
    const post = (await draftPosts(locale)).find((draft) => draft.slug === slug)
    if (post) return withArticlePhoto(post, locale)
  }
  const post = await api.get<BlogPost>(
    `${ApiEndpoints.CLIENT_POST}/${slug}?locale=${locale}`,
    {
      tags: getCacheTags.blogPosts(locale),
      revalidate: 1800,
    }
  )
  return post ? withArticlePhoto(post, locale) : post
}

export async function getAllBlogPostSlugs(
  locale: Locale = defaultLocale
): Promise<string[]> {
  try {
    const posts = previewDrafts
      ? await draftPosts(locale)
      : await api.get<BlogPost[]>(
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
