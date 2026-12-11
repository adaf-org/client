import Form from "next/form"
import Link from "next/link"
import { ArticleCard } from "@/components/ds/ArticleCard"
import { EmptyState } from "@/components/ds/EmptyState"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import { isFiltered, newsSearch, pageNumbers, selectNews, type NewsQuery } from "@/lib/news"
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
}

interface BlogGridProps {
  posts: BlogPost[]
  query: NewsQuery
  locale: Locale
  labels: NewsLabels
}

/** Where the list starts: page links land here rather than at the top of the page. */
const LIST_ID = "articles"

/**
 * News list. Search, topic and page live in the URL and are applied on the
 * server (lib/news.ts), so the list works without JavaScript and each page
 * of results can be shared.
 */
export function BlogGrid({ posts, query, locale, labels }: Readonly<BlogGridProps>) {
  const base = href(locale, "news")
  const { items, page, totalPages, matching, total, topics } = selectNews(posts, query)
  const listHref = (next: Partial<NewsQuery>) => `${base}${newsSearch({ ...query, ...next })}`

  // The newest article leads the first page, unless the list is being searched or filtered.
  const showLead = page === 1 && !isFiltered(query) && items.length > 1
  const lead = showLead ? items[0] : undefined
  const rest = showLead ? items.slice(1) : items

  const cardProps = (post: BlogPost) => {
    const iso = post.published_at ?? post.created_at
    return {
      href: href(locale, "news", post.slug),
      title: post.title,
      summary: post.description,
      image: post.post_image,
      topic: post.tag,
      date: iso ? { iso, label: formatDate(iso, locale) } : null,
    }
  }

  if (posts.length === 0) return <EmptyState title={labels.empty_title} message={labels.empty_body} />

  return (
    <div id={LIST_ID} className="scroll-mt-28">
      <div role="search" aria-label={labels.filter_label} className="mb-12 flex flex-col gap-6 border-b border-line pb-8">
        <Form action={base} scroll={false} className="max-w-xl">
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

        {topics.length > 1 && (
          <nav aria-labelledby="news-topics">
            <p id="news-topics" className="mb-2 font-semibold">
              {labels.topic_label}
            </p>
            <ul className="flex flex-wrap gap-2">
              {["", ...topics].map((topic) => {
                const current = topic.toLowerCase() === query.topic.toLowerCase()
                return (
                  <li key={topic || "all"}>
                    <Button asChild size="sm" variant={current ? "secondary" : "outline"}>
                      <Link
                        href={listHref({ topic, page: 1 })}
                        scroll={false}
                        aria-current={current ? "page" : undefined}
                      >
                        {topic || labels.all_topics}
                      </Link>
                    </Button>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <p role="status" className="text-sm text-muted-ink">
            {labels.showing.replace("{count}", String(matching)).replace("{total}", String(total))}
          </p>
          {isFiltered(query) && (
            <Link
              href={`${base}#${LIST_ID}`}
              scroll={false}
              className="text-sm font-semibold text-heart-ink underline underline-offset-4 hover:text-brand"
            >
              {labels.clear}
            </Link>
          )}
        </div>
      </div>

      {items.length > 0 ? (
        <>
          {lead && (
            <div className="mb-16 border-b border-line pb-16">
              <ArticleCard {...cardProps(lead)} featured />
            </div>
          )}
          {rest.length > 0 && (
            <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <li key={post.slug}>
                  <ArticleCard {...cardProps(post)} />
                </li>
              ))}
            </ul>
          )}
        </>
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
        <nav aria-label={labels.pagination} className="mt-14">
          <ul className="flex flex-wrap items-center justify-center gap-2">
            <li>
              <PageLink href={page > 1 ? `${listHref({ page: page - 1 })}#${LIST_ID}` : undefined}>
                {labels.previous}
              </PageLink>
            </li>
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
                      n === page ? "bg-heart-ink text-white" : "text-ink hover:bg-mist",
                    )}
                  >
                    {n}
                  </Link>
                </li>
              ),
            )}
            <li>
              <PageLink href={page < totalPages ? `${listHref({ page: page + 1 })}#${LIST_ID}` : undefined}>
                {labels.next}
              </PageLink>
            </li>
          </ul>
        </nav>
      )}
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
    <Link href={to} className={cn(className, "text-ink hover:bg-mist")}>
      {children}
    </Link>
  )
}
