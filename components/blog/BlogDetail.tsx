import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import ReactMarkdown, { type Components } from "react-markdown"
import rehypeRaw from "rehype-raw"
import remarkGfm from "remark-gfm"
import { ArticleCard } from "@/components/ds/ArticleCard"
import { Breadcrumbs } from "@/components/ds/Breadcrumbs"
import { Container } from "@/components/ds/Container"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import type { Dictionary } from "@/lib/dictionaries"
import { clientEnv } from "@/lib/env"
import { headingId, markdownHeadings, type Heading } from "@/lib/headings"
import { MISSION } from "@/lib/home-content"
import type { Locale } from "@/lib/i18n"
import { newsSearch, readingMinutes } from "@/lib/news"
import { articlePhotoPosition } from "@/lib/news-photos"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { formatDate, isExternalUrl } from "@/lib/utils"
import type { BlogPost } from "@/types"
import { ReadingProgress } from "./ReadingProgress"
import { ShareLinks } from "./ShareLinks"

interface BlogDetailProps {
  post: BlogPost
  allPosts: BlogPost[]
  locale: Locale
  dict: Dictionary
}

const BODY_ID = "article-body"

/** Newspaper small capitals, for section names and labels. */
const SMALL_CAPS = "[font-variant-caps:all-small-caps] tracking-[0.06em]"

/** The plain text of a heading's children, for its id. */
function nodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(nodeText).join("")
  if (node && typeof node === "object" && "props" in node) {
    return nodeText((node as { props: { children?: ReactNode } }).props.children)
  }
  return ""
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
  // Same ids as the contents list (lib/headings.ts), so its links land here.
  h2: ({ children }) => <h2 id={headingId(nodeText(children))}>{children}</h2>,
  // A picture in the text, with its title as the caption (the magazine scan of
  // lib/news-photos.ts). Spans, not figure: markdown puts it inside a paragraph.
  img: ({ src, alt, title }) =>
    typeof src === "string" && src ? (
      <span className="my-10 block">
        <Image src={src} alt={alt ?? ""} width={1200} height={800} sizes="(min-width: 768px) 640px, 100vw" className="my-0! h-auto w-full" />
        {title && (
          <span aria-hidden="true" className="mt-2 block border-b border-line pb-2.5 text-left text-sm leading-snug text-muted-ink italic">
            {title}
          </span>
        )}
      </span>
    ) : null,
}

function postTime(post: BlogPost): number {
  const time = new Date(post.published_at ?? post.created_at ?? 0).getTime()
  return Number.isNaN(time) ? 0 : time
}

const byDate = (all: BlogPost[]) => [...all].sort((a, b) => postTime(b) - postTime(a))

/** Up to 3 other articles: same topic first, then the most recent (stable order, no shuffling). */
function relatedPosts(post: BlogPost, all: BlogPost[]): BlogPost[] {
  return all
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      const sameA = a.tag === post.tag ? 1 : 0
      const sameB = b.tag === post.tag ? 1 : 0
      return sameB - sameA || postTime(b) - postTime(a)
    })
    .slice(0, 3)
}

/** The articles just older and just newer than this one. */
function neighbours(post: BlogPost, all: BlogPost[]): { older?: BlogPost; newer?: BlogPost } {
  const sorted = byDate(all)
  const index = sorted.findIndex((p) => p.slug === post.slug)
  if (index === -1) return {}
  return { newer: sorted[index - 1], older: sorted[index + 1] }
}

function Contents({ headings, title }: Readonly<{ headings: Heading[]; title: string }>) {
  return (
    <nav aria-label={title}>
      <p className={`font-news text-lg font-bold ${SMALL_CAPS}`}>{title}</p>
      <ol className="mt-2 border-t border-ink">
        {headings.map((heading) => (
          <li key={heading.id} className="border-b border-line">
            <a href={`#${heading.id}`} className="block py-2.5 font-news text-base leading-snug text-ink no-underline hover:text-heart-ink hover:underline">
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/**
 * An article laid out like a newspaper page: the section and date between
 * rules, a centred serif headline and standfirst, the byline, the photo and
 * its caption, then justified serif text opening on a drop cap, beside a
 * ruled column with the contents and the latest headlines.
 */
export function BlogDetail({ post, allPosts, locale, dict }: Readonly<BlogDetailProps>) {
  const iso = post.published_at ?? post.created_at
  const longDate = iso ? formatDate(iso, locale, { weekday: "long", year: "numeric", month: "long", day: "numeric" }) : ""
  const readingTime = dict.news.reading_time.replace("{n}", String(readingMinutes(post.post_content)))
  const related = relatedPosts(post, allPosts)
  const latest = byDate(allPosts).filter((p) => p.slug !== post.slug).slice(0, 5)
  const { older, newer } = neighbours(post, allPosts)
  const newsHref = href(locale, "news")
  const topicHref = post.tag ? `${newsHref}${newsSearch({ topic: post.tag })}#articles` : newsHref
  const url = `${clientEnv.CLIENT_URL}${href(locale, "news", post.slug)}`
  const headings = markdownHeadings(post.post_content)
  const showContents = headings.length >= 2
  const author = post.author_name || "ADAF"

  return (
    <>
      <ReadingProgress targetId={BODY_ID} label={dict.news.reading_progress} />

      {/* Plain newsprint: the site's paper texture stays behind other pages. */}
      <article className="bg-paper">
        <header>
          <Container className="pt-6 md:pt-8">
            <Breadcrumbs
              label={dict.a11y.breadcrumb}
              items={[
                { label: dict.navigation.home, href: href(locale, "home") },
                { label: dict.navigation.news, href: newsHref },
                { label: post.title },
              ]}
            />

            {/* Section strip: thick rule above, thin rule below. */}
            <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t-4 border-b border-ink py-2.5">
              {post.tag ? (
                <Link href={topicHref} className={`font-news text-xl font-bold text-heart-ink no-underline hover:underline ${SMALL_CAPS}`}>
                  {post.tag}
                </Link>
              ) : (
                <span />
              )}
              {iso && (
                <time dateTime={iso} className="font-news text-base text-muted-ink first-letter:uppercase">
                  {longDate}
                </time>
              )}
            </div>

            <div className="mx-auto max-w-4xl py-10 text-center md:py-14">
              <h1 className="font-news text-[2.5rem] leading-[1.06] font-bold tracking-[-0.01em] md:text-6xl lg:text-[4.25rem]">
                {typeset(post.title)}
              </h1>
              {post.description && (
                <p className="mx-auto mt-6 max-w-3xl font-news text-xl leading-snug text-muted-ink italic md:text-2xl">
                  {typeset(post.description)}
                </p>
              )}
              <div className="mx-auto mt-8 flex max-w-xl flex-col items-center gap-5 border-t border-line pt-5">
                <p className="font-news text-lg">
                  <span className={SMALL_CAPS}>{dict.news.by.replace("{name}", "").trim()}</span>{" "}
                  <span className="font-bold">{author}</span>
                  <span aria-hidden="true" className="mx-3 inline-block h-3.5 w-px bg-line align-middle" />
                  <span className="text-muted-ink">{readingTime}</span>
                </p>
                <ShareLinks url={url} title={post.title} labels={dict.news} />
              </div>
            </div>
          </Container>

          {/* The article's photo as the page's hero: edge to edge, like the other pages' header photos. */}
          {post.post_image?.url && (
            <figure>
              <div className="relative aspect-[16/9] max-h-[75vh] w-full overflow-hidden bg-mist md:aspect-[21/9]">
                <Image
                  src={post.post_image.url}
                  alt={post.post_image.alt ?? ""}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                  style={{ objectPosition: articlePhotoPosition(post.slug, post.post_image.url) }}
                />
              </div>
              {post.post_image.alt && (
                <Container as="figcaption" aria-hidden="true">
                  <span className="block border-b border-line py-2.5 font-news text-sm text-muted-ink italic">{post.post_image.alt}</span>
                </Container>
              )}
            </figure>
          )}
        </header>

        <Container className="pt-10 pb-20 md:pt-14">
          <div className="lg:grid lg:grid-cols-12">
            <div className="lg:col-span-8 lg:pr-12">
              <div className="mx-auto max-w-[40rem]">
                {showContents && (
                  <details className="mb-10 border-y border-ink py-3 lg:hidden">
                    <summary className={`cursor-pointer font-news text-lg font-bold ${SMALL_CAPS}`}>{dict.news.in_this_article}</summary>
                    <div className="mt-3">
                      <Contents headings={headings} title={dict.news.in_this_article} />
                    </div>
                  </details>
                )}

                {/* Justified serif text opening on a drop cap. Quotes keep their own marks (« » in French):
                    the plugin's added “ ” are removed. A closing paragraph in italics alone is the source note. */}
                <div
                  id={BODY_ID}
                  className="prose prose-lg max-w-none font-news text-ink hyphens-auto md:prose-xl prose-headings:font-news prose-headings:text-ink prose-h2:mt-12 prose-h2:scroll-mt-[calc(var(--navbar-height)+2rem)] prose-h2:border-t prose-h2:border-ink prose-h2:pt-4 prose-h2:text-left prose-h2:text-[1.5rem] prose-h2:leading-tight prose-p:text-justify prose-a:text-heart-ink prose-a:underline-offset-4 prose-strong:text-ink prose-blockquote:border-l-heart prose-blockquote:text-ink [--tw-prose-bullets:var(--heart)] [--tw-prose-counters:var(--heart-ink)] [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none [&>p:first-child]:first-letter:float-left [&>p:first-child]:first-letter:mt-[0.08em] [&>p:first-child]:first-letter:mr-3 [&>p:first-child]:first-letter:text-[4.4em] [&>p:first-child]:first-letter:leading-[0.78] [&>p:first-child]:first-letter:font-bold [&>p:first-child]:first-letter:text-heart-ink [&>p:last-child:has(>em:only-child)]:mt-12 [&>p:last-child:has(>em:only-child)]:border-t [&>p:last-child:has(>em:only-child)]:border-ink [&>p:last-child:has(>em:only-child)]:pt-4 [&>p:last-child:has(>em:only-child)]:text-left [&>p:last-child:has(>em:only-child)]:text-base [&>p:last-child:has(>em:only-child)]:text-muted-ink"
                >
                  <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={markdownComponents}>
                    {post.post_content}
                  </ReactMarkdown>
                </div>

                <footer className="mt-12 space-y-10">
                  <div className="flex flex-wrap items-center justify-between gap-6 border-y border-ink py-4">
                    {post.tag ? (
                      <p className="flex flex-wrap items-baseline gap-3">
                        <span className={`font-news text-base text-muted-ink ${SMALL_CAPS}`}>{dict.news.topic_label}</span>
                        <Link href={topicHref} className={`font-news text-lg font-bold text-heart-ink no-underline hover:underline ${SMALL_CAPS}`}>
                          {post.tag}
                        </Link>
                      </p>
                    ) : (
                      <span />
                    )}
                    <ShareLinks url={url} title={post.title} labels={dict.news} />
                  </div>

                  <section aria-labelledby="about-author" className="border-t-4 border-double border-ink pt-5">
                    <p className={`font-news text-base text-muted-ink ${SMALL_CAPS}`}>{dict.news.published_by}</p>
                    <h2 id="about-author" className="font-news text-2xl">
                      {author}
                    </h2>
                    <p className="mt-2 font-news text-lg leading-relaxed">{typeset(MISSION[locale])}</p>
                    <Link
                      href={href(locale, "about")}
                      className="mt-2 inline-block font-semibold text-heart-ink underline underline-offset-4 hover:text-brand"
                    >
                      {dict.news.about_adaf}
                    </Link>
                  </section>

                  {(older || newer) && (
                    <nav aria-label={dict.news.pagination} className="grid border-y border-ink sm:grid-cols-2 sm:divide-x sm:divide-line">
                      {older ? <Neighbour post={older} label={dict.news.previous_article} locale={locale} /> : <span />}
                      {newer && <Neighbour post={newer} label={dict.news.next_article} locale={locale} alignEnd />}
                    </nav>
                  )}

                  <p>
                    <Link href={newsHref} className="font-semibold text-heart-ink underline underline-offset-4 hover:text-brand">
                      {dict.news.back_to_news}
                    </Link>
                  </p>
                </footer>
              </div>
            </div>

            {/* A newspaper's side column: contents, then the latest headlines, behind a column rule. */}
            <aside className="hidden lg:col-span-4 lg:block lg:border-l lg:border-line lg:pl-10">
              <div className="sticky top-[calc(var(--navbar-height)+2rem)] space-y-10">
                {showContents && <Contents headings={headings} title={dict.news.in_this_article} />}
                {latest.length > 0 && (
                  <section aria-labelledby="latest-title">
                    <h2 id="latest-title" className={`font-news text-lg font-bold ${SMALL_CAPS}`}>
                      {dict.news.latest}
                    </h2>
                    <ul className="mt-2 border-t border-ink">
                      {latest.map((item) => {
                        const itemDate = item.published_at ?? item.created_at
                        return (
                          <li key={item.slug} className="border-b border-line py-3">
                            {item.tag && <p className={`font-news text-sm text-heart-ink ${SMALL_CAPS}`}>{item.tag}</p>}
                            <Link
                              href={href(locale, "news", item.slug)}
                              className="block font-news text-lg leading-snug font-bold text-ink no-underline hover:underline"
                            >
                              {item.title}
                            </Link>
                            {itemDate && (
                              <time dateTime={itemDate} className="mt-1 block text-sm text-muted-ink">
                                {formatDate(itemDate, locale)}
                              </time>
                            )}
                          </li>
                        )
                      })}
                    </ul>
                  </section>
                )}
              </div>
            </aside>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-white">
          <Container className="py-16 md:py-20">
            <h2 id="related-title" className={`mb-10 border-t-4 border-b border-ink py-2.5 font-news text-2xl md:text-3xl ${SMALL_CAPS}`}>
              {dict.news.related}
            </h2>
            <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-0 lg:divide-x lg:divide-line">
              {related.map((item) => {
                const itemDate = item.published_at ?? item.created_at
                return (
                  <li key={item.slug} className="lg:px-8 lg:first:pl-0 lg:last:pr-0">
                    <ArticleCard
                      href={href(locale, "news", item.slug)}
                      title={item.title}
                      summary={item.description}
                      image={item.post_image}
                      imagePosition={articlePhotoPosition(item.slug, item.post_image?.url)}
                      topic={item.tag}
                      author={item.author_name}
                      readingTime={dict.news.reading_time.replace("{n}", String(readingMinutes(item.post_content)))}
                      date={itemDate ? { iso: itemDate, label: formatDate(itemDate, locale) } : null}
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

function Neighbour({ post, label, locale, alignEnd }: Readonly<{ post: BlogPost; label: string; locale: Locale; alignEnd?: boolean }>) {
  return (
    <Link
      href={href(locale, "news", post.slug)}
      className={`group block py-4 no-underline sm:px-5 sm:first:pl-0 ${alignEnd ? "sm:text-right sm:last:pr-0" : ""}`}
    >
      <span className={`block font-news text-base text-muted-ink ${SMALL_CAPS}`}>{label}</span>
      <span className="mt-1 block font-news text-xl leading-snug font-bold text-ink group-hover:underline group-hover:underline-offset-4">
        {post.title}
      </span>
    </Link>
  )
}
