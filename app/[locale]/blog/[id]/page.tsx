import { Metadata } from "next"
import { notFound } from "next/navigation"
import { BlogDetail } from "@/components/blog"
import { getBlogPostBySlug, getAllBlogPostSlugs, getBlogData } from "@/actions"
import { getDictionary } from "@/lib/dictionaries"
import { clientEnv } from "@/lib/env"
import { orNotFound } from "@/lib/api.client"
import { isLocale, locales, toLocale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { buildLocaleAlternates } from "@/lib/utils"

interface BlogDetailPageProps {
  params: Promise<{
    locale: string
    id: string
  }>
}

export async function generateStaticParams() {
  const paths: { locale: string; id: string }[] = []

  for (const locale of locales) {
    try {
      const postSlugs = await getAllBlogPostSlugs(locale)
      const localePaths = postSlugs.map((slug) => ({
        locale,
        id: slug,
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
  const slug = id

  try {
    const post = await getBlogPostBySlug(slug, toLocale(locale))

    return {
      title: post.title,
      description: post.description,
      // Same slug in every language; hreflang was missing on articles before.
      alternates: buildLocaleAlternates(locale, `/blog/${slug}`),
      openGraph: {
        title: post.title,
        description: post.description,
        type: "article",
        publishedTime: post.published_at ?? undefined,
        authors: [post.author_name],
        images: post.post_image
          ? [
              {
                url: post.post_image.url,
                alt: post.post_image.alt ?? post.title,
              },
            ]
          : undefined,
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
  const slug = id

  if (!isLocale(locale)) notFound()

  const [post, blogData, dict] = await Promise.all([
    orNotFound(getBlogPostBySlug(slug, locale)),
    getBlogData(locale),
    getDictionary(locale),
  ])

    const allPosts = blogData?.posts ?? []

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      author: {
        "@type": "Person",
        name: post.author_name,
      },
      datePublished: post.published_at ?? post.created_at ?? undefined,
      image: post.post_image?.url ?? undefined,
      url: `${clientEnv.CLIENT_URL}${href(locale, "news", slug)}`,
      inLanguage: locale,
      publisher: {
        "@type": "Organization",
        name: "ADAF Foundation",
        logo: "https://res.cloudinary.com/daw6bzj8m/image/upload/v1755099530/Adaf_logo_19c3319273.png",
      },
    }

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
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
      </>
    )
}

// Route-segment cache lifetime (Next.js ISR layer).
// The fetch-level revalidate: 600 in getBlogPostBySlug controls data freshness
// independently; this value covers the full page HTML cache on the CDN edge.
export const revalidate = 1800
