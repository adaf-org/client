import Image from "next/image"
import Link from "next/link"
import ReactMarkdown, { type Components } from "react-markdown"
import rehypeRaw from "rehype-raw"
import remarkGfm from "remark-gfm"
import { ArticleCard } from "@/components/ds/ArticleCard"
import { Breadcrumbs } from "@/components/ds/Breadcrumbs"
import { Container } from "@/components/ds/Container"
import { NdopBand } from "@/components/ds/NdopBand"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import { SharePost } from "@/components/global/SharePost"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { formatDate, isExternalUrl } from "@/lib/utils"
import type { BlogPost } from "@/types"

interface BlogDetailProps {
  post: BlogPost
  allPosts: BlogPost[]
  locale: Locale
  dict: Dictionary
}

const markdownComponents: Components = {
  a: ({ href: target = "", children }) =>
    isExternalUrl(target) ? (
      <a href={target} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <LocalizedLink href={target}>{children}</LocalizedLink>
    ),
  img: ({ src, alt }) =>
    typeof src === "string" && src ? (
      <Image src={src} alt={alt ?? ""} width={1200} height={800} sizes="(min-width: 768px) 704px, 100vw" className="h-auto w-full rounded-md" />
    ) : null,
}

/** Whole minutes at 200 words per minute, at least 1. */
function readingMinutes(text: string): number {
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200))
}

/** Up to 3 other articles: same topic first, then the most recent (stable order, no shuffling). */
function relatedPosts(post: BlogPost, all: BlogPost[]): BlogPost[] {
  const time = (p: BlogPost) => new Date(p.published_at ?? p.created_at ?? 0).getTime()
  return all
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      const sameA = a.tag === post.tag ? 1 : 0
      const sameB = b.tag === post.tag ? 1 : 0
      return sameB - sameA || time(b) - time(a)
    })
    .slice(0, 3)
}

export function BlogDetail({ post, allPosts, locale, dict }: Readonly<BlogDetailProps>) {
  const iso = post.published_at ?? post.created_at
  const related = relatedPosts(post, allPosts)
  const newsHref = href(locale, "news")

  return (
    <>
      <article>
        <header>
          <Container width="prose" className="pt-8 pb-10 md:pt-10">
            <Breadcrumbs
              label={dict.a11y.breadcrumb}
              items={[
                { label: dict.navigation.home, href: href(locale, "home") },
                { label: dict.navigation.news, href: newsHref },
                { label: post.title },
              ]}
            />
            <p className="mt-8 flex flex-wrap gap-x-3 text-sm text-muted-ink">
              {post.tag && <span className="font-semibold text-heart-ink">{post.tag}</span>}
              {iso && <time dateTime={iso}>{formatDate(iso, locale)}</time>}
              <span>{dict.news.reading_time.replace("{n}", String(readingMinutes(post.post_content ?? "")))}</span>
            </p>
            <h1 className="mt-3 text-3xl leading-[1.12] md:text-5xl">{typeset(post.title)}</h1>
            {post.description && <p className="mt-5 text-xl text-muted-ink">{typeset(post.description)}</p>}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-line py-5">
              <div className="flex items-center gap-3">
                {post.author_image?.url && (
                  <Image src={post.author_image.url} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
                )}
                {post.author_name && <p className="font-semibold">{dict.news.by.replace("{name}", post.author_name)}</p>}
              </div>
              <SharePost
                title={dict.common.share_post}
                tooltipText={dict.common.share_post_link}
                successMessage={dict.common.share_post_copied}
              />
            </div>
          </Container>

          {post.post_image?.url && (
            <Container className="mb-12">
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
                <Image src={post.post_image.url} alt={post.post_image.alt ?? ""} fill priority sizes="(min-width: 1200px) 1200px, 100vw" className="object-cover" />
              </div>
            </Container>
          )}
        </header>

        <Container width="prose" className="pb-16">
          {/* Quotes keep their own marks (« » in French): the plugin's added “ ” are removed. */}
          <div className="prose prose-lg max-w-none text-ink prose-headings:text-ink prose-a:text-heart-ink prose-a:underline-offset-4 prose-strong:text-ink prose-blockquote:border-l-heart prose-blockquote:text-ink [--tw-prose-bullets:var(--heart)] [--tw-prose-counters:var(--heart-ink)] [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={markdownComponents}>
              {post.post_content}
            </ReactMarkdown>
          </div>
          <p className="mt-12">
            <Link href={newsHref} className="font-semibold text-heart-ink underline underline-offset-4 hover:text-brand">
              {dict.news.back_to_news}
            </Link>
          </p>
        </Container>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-mist">
          <NdopBand tone="heart" />
          <Container className="py-16">
            <h2 id="related-title" className="mb-10 text-3xl">
              {dict.news.related}
            </h2>
            <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => {
                const date = item.published_at ?? item.created_at
                return (
                  <li key={item.slug}>
                    <ArticleCard
                      href={href(locale, "news", item.slug)}
                      title={item.title}
                      summary={item.description}
                      image={item.post_image}
                      topic={item.tag}
                      date={date ? { iso: date, label: formatDate(date, locale) } : null}
                      headingLevel="h3"
                    />
                  </li>
                )
              })}
            </ul>
          </Container>
        </section>
      )}
    </>
  )
}
