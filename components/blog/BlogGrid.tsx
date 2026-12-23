import Form from "next/form"
import Link from "next/link"
import type { ReactNode } from "react"
import { ArticleCard } from "@/components/ds/ArticleCard"
import { EmptyState } from "@/components/ds/EmptyState"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import { articlePhotoPosition } from "@/lib/news-photos"
import { isFiltered, newsSearch, pageNumbers, readingMinutes, selectNews, type NewsQuery } from "@/lib/news"
import { href } from "@/lib/routes"
import { cn, formatDate } from "@/lib/utils"
import type { BlogPost } from "@/types"

export interface NewsLabels {
  empty_title: string
  empty_body: string
  filter_label: string
  search_label: string
  search_placeholder: string
  search_button: string
  topic_label: string
  all_topics: string
  clear: string
  showing: string
  no_results_title: string
  no_results_body: string
  pagination: string
  previous: string
  next: string
  page: string
  reading_time: string
  featured: string
  latest: string
  topics_title: string
}

interface BlogGridProps {
  posts: BlogPost[]
  query: NewsQuery
  locale: Locale
  labels: NewsLabels
  /** Boxes under the search in the sidebar (magazine, about ADAF). */
  aside?: ReactNode
}

/** Where the list starts: page links land here rather than at the top of the page. */
const LIST_ID = "articles"

/**
 * The news list, laid out like a blog: topics as tabs, the newest article as
 * the lead story, then the others beside a sidebar with the search. Search,
 * topic and page live in the URL and are applied on the server
 * (lib/news.ts), so the list works without JavaScript and each page of
 * results can be shared.
 */
export function BlogGrid({ posts, query, locale, labels, aside }: Readonly<BlogGridProps>) {
  const base = href(locale, "news")
  const { items, page, totalPages, matching, total, topics, topicCounts } = selectNews(posts, query)
  const listHref = (next: Partial<NewsQuery>) => `${base}${newsSearch({ ...query, ...next })}`
  const filtered = isFiltered(query)

  // The newest article leads the first page, unless the list is being searched or filtered.
  const showLead = page === 1 && !filtered && items.length > 1
  const lead = showLead ? items[0] : undefined
  const rest = showLead ? items.slice(1) : items

  const cardProps = (post: BlogPost) => {
    const iso = post.published_at ?? post.created_at
    return {
      href: href(locale, "news", post.slug),
      title: post.title,
      summary: post.description,
      image: post.post_image,
      imagePosition: articlePhotoPosition(post.slug, post.post_image?.url),
      topic: post.tag,
      author: post.author_name,
      readingTime: labels.reading_time.replace("{n}", String(readingMinutes(post.post_content))),
      date: iso ? { iso, label: formatDate(iso, locale) } : null,
    }
  }

  if (posts.length === 0) return <EmptyState title={labels.empty_title} message={labels.empty_body} />

  return (
    <div id={LIST_ID} className="scroll-mt-28">
      {topics.length > 1 && (
        <nav aria-label={labels.topics_title} className="mb-12 border-t-4 border-b border-ink">
          <ul className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {["", ...topics].map((topic) => {
              const current = topic.toLowerCase() === query.topic.toLowerCase()
              const count = topic ? topicCounts[topic] : total
              return (
                <li key={topic || "all"} className="shrink-0">
                  <Link
                    href={`${listHref({ topic, page: 1 })}#${LIST_ID}`}
                    scroll={false}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center gap-2 border-b-[3px] px-3 font-semibold whitespace-nowrap no-underline",
                      current ? "border-heart text-ink" : "border-transparent text-muted-ink hover:text-ink",
                    )}
                  >
                    {topic || labels.all_topics}
                    <span className="text-sm font-normal text-muted-ink">{count}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}

      {lead && (
        <div className="mb-14 border-b-4 border-double border-ink pb-14">
          <ArticleCard {...cardProps(lead)} featured kicker={labels.featured} />
        </div>
      )}

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className="font-news text-2xl md:text-3xl">{filtered ? labels.showing.replace("{count}", String(matching)).replace("{total}", String(total)) : labels.latest}</h2>
            {filtered && (
              <Link
                href={`${base}#${LIST_ID}`}
                scroll={false}
                className="text-sm font-semibold text-heart-ink underline underline-offset-4 hover:text-brand"
              >
                {labels.clear}
              </Link>
            )}
          </div>

          {items.length > 0 ? (
            rest.length > 0 && (
              <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
                {rest.map((post) => (
                  <li key={post.slug} className="border-t border-ink pt-5">
                    <ArticleCard {...cardProps(post)} />
                  </li>
                ))}
              </ul>
            )
          ) : (
            <EmptyState title={labels.no_results_title} message={labels.no_results_body}>
              <Button asChild variant="outline">
                <Link href={`${base}#${LIST_ID}`} scroll={false}>
                  {labels.clear}
                </Link>
              </Button>
            </EmptyState>
          )}

          {totalPages > 1 && (
            <nav aria-label={labels.pagination} className="mt-14 border-t border-line pt-8">
              <ul className="flex flex-wrap items-center justify-between gap-2">
                <li>
                  <PageLink href={page > 1 ? `${listHref({ page: page - 1 })}#${LIST_ID}` : undefined}>
                    {labels.previous}
                  </PageLink>
                </li>
                <li>
                  <ul className="flex flex-wrap items-center gap-1">
                    {pageNumbers(page, totalPages).map((n, index) =>
                      n === "gap" ? (
                        <li key={`gap-${index}`} aria-hidden="true" className="px-2 text-muted-ink">
                          …
                        </li>
                      ) : (
                        <li key={n}>
                          <Link
                            href={`${listHref({ page: n })}#${LIST_ID}`}
                            aria-label={labels.page.replace("{n}", String(n))}
                            aria-current={n === page ? "page" : undefined}
                            className={cn(
                              "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md font-semibold no-underline",
                              n === page ? "bg-ink text-white" : "text-ink hover:bg-mist",
                            )}
                          >
                            {n}
                          </Link>
                        </li>
                      ),
                    )}
                  </ul>
                </li>
                <li>
                  <PageLink href={page < totalPages ? `${listHref({ page: page + 1 })}#${LIST_ID}` : undefined}>
                    {labels.next}
                  </PageLink>
                </li>
              </ul>
            </nav>
          )}
        </div>

        <aside className="space-y-10 lg:col-span-4 lg:border-l lg:border-line lg:pl-10">
          <div role="search" aria-label={labels.filter_label}>
            <Form action={base} scroll={false}>
              <label htmlFor="news-q" className="mb-2 block font-semibold">
                {labels.search_label}
              </label>
              <div className="flex gap-2">
                <input
                  // Reset the field when the URL changes (e.g. "clear filters").
                  key={query.q}
                  id="news-q"
                  name="q"
                  type="search"
                  defaultValue={query.q}
                  placeholder={labels.search_placeholder}
                  className="min-h-12 w-full min-w-0 rounded-md border-2 border-line bg-white px-4 text-base outline-none focus-visible:border-ink"
                />
                {query.topic && <input type="hidden" name="topic" value={query.topic} />}
                <Button type="submit" className="min-h-12 shrink-0">
                  {labels.search_button}
                </Button>
              </div>
            </Form>
          </div>
          {aside}
        </aside>
      </div>
    </div>
  )
}

/** Previous/next: a link, or dimmed text on the first/last page. */
function PageLink({ href: to, children }: Readonly<{ href?: string; children: React.ReactNode }>) {
  const className = "inline-flex min-h-11 items-center rounded-md px-4 font-semibold no-underline"
  if (!to) {
    return (
      <span aria-disabled="true" className={cn(className, "text-muted-ink opacity-60")}>
        {children}
      </span>
    )
  }
  return (
    <Link href={to} className={cn(className, "text-ink ring-1 ring-line hover:bg-mist")}>
      {children}
    </Link>
  )
}
