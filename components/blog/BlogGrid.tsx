"use client"

import { useId, useMemo, useState } from "react"
import { ArticleCard } from "@/components/ds/ArticleCard"
import { EmptyState } from "@/components/ds/EmptyState"
import { Button } from "@/components/ui/button"
import { usePagination } from "@/hooks/usePagination"
import { toLocale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { cn, formatDate } from "@/lib/utils"
import type { BlogPost } from "@/types"

export interface NewsLabels {
  empty_title: string
  empty_body: string
  filter_label: string
  search_label: string
  search_placeholder: string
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
  locale: string
  labels: NewsLabels
}

function postTime(post: BlogPost): number {
  const iso = post.published_at ?? post.created_at
  return iso ? new Date(iso).getTime() : 0
}

function matches(post: BlogPost, search: string, topic: string): boolean {
  const q = search.trim().toLowerCase()
  const inText =
    !q || [post.title, post.description, post.author_name, post.post_content].some((v) => v?.toLowerCase().includes(q))
  const inTopic = !topic || post.tag?.toLowerCase() === topic.toLowerCase()
  return inText && inTopic
}

/**
 * News list with search, topic filter and pagination (in the browser for
 * now; moves to server-side filtering with URL parameters in phase 5).
 */
export function BlogGrid({ posts, locale, labels }: Readonly<BlogGridProps>) {
  const [search, setSearch] = useState("")
  const [topic, setTopic] = useState("")
  const searchId = useId()
  const topics = Array.from(new Set(posts.map((p) => p.tag).filter(Boolean)))
  // Newest first, whatever order the CMS sends.
  const sorted = useMemo(() => [...posts].sort((a, b) => postTime(b) - postTime(a)), [posts])

  const {
    currentPage,
    totalPages,
    currentItems,
    handlePageChange,
    getPageNumbers,
    canGoPrevious,
    canGoNext,
    filteredCount,
    totalItems,
  } = usePagination<BlogPost>({
    items: sorted,
    filterOptions: {
      searchTerm: search,
      selectedTag: topic,
      filterFn: (items, s, t) => items.filter((post) => matches(post, s, t)),
    },
  })

  // The newest article leads the first page, unless the list is being searched or filtered.
  const showLead = currentPage === 1 && !search.trim() && !topic && currentItems.length > 1
  const lead = showLead ? currentItems[0] : undefined
  const rest = showLead ? currentItems.slice(1) : currentItems

  const cardProps = (post: BlogPost) => {
    const iso = post.published_at ?? post.created_at
    return {
      href: href(toLocale(locale), "news", post.slug),
      title: post.title,
      summary: post.description,
      image: post.post_image,
      topic: post.tag,
      date: iso ? { iso, label: formatDate(iso, locale) } : null,
    }
  }

  const clear = () => {
    setSearch("")
    setTopic("")
  }

  if (posts.length === 0) return <EmptyState title={labels.empty_title} message={labels.empty_body} />

  return (
    <>
      <div
        role="search"
        aria-label={labels.filter_label}
        className="mb-12 flex flex-col gap-6 border-b border-line pb-8"
      >
        <div className="max-w-xl">
          <label htmlFor={searchId} className="mb-2 block font-semibold">
            {labels.search_label}
          </label>
          <input
            id={searchId}
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={labels.search_placeholder}
            className="min-h-12 w-full rounded-md border-2 border-line bg-white px-4 text-base outline-none focus-visible:border-ink"
          />
        </div>

        {topics.length > 1 && (
          <fieldset>
            <legend className="mb-2 font-semibold">{labels.topic_label}</legend>
            <div className="flex flex-wrap gap-2">
              {["", ...topics].map((t) => (
                <Button
                  key={t || "all"}
                  type="button"
                  size="sm"
                  variant={topic === t ? "secondary" : "outline"}
                  aria-pressed={topic === t}
                  onClick={() => setTopic(t)}
                >
                  {t || labels.all_topics}
                </Button>
              ))}
            </div>
          </fieldset>
        )}

        <p aria-live="polite" className="text-sm text-muted-ink">
          {labels.showing.replace("{count}", String(filteredCount)).replace("{total}", String(totalItems))}
        </p>
      </div>

      {currentItems.length > 0 ? (
        <>
          {lead && (
            <div className="mb-16 border-b border-line pb-16">
              <ArticleCard {...cardProps(lead)} featured />
            </div>
          )}
          {rest.length > 0 && (
            <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => {
                return (
                  <li key={post.slug}>
                    <ArticleCard {...cardProps(post)} />
                  </li>
                )
              })}
            </ul>
          )}
        </>
      ) : (
        <EmptyState title={labels.no_results_title} message={labels.no_results_body}>
          <Button variant="outline" onClick={clear}>
            {labels.clear}
          </Button>
        </EmptyState>
      )}

      {totalPages > 1 && (
        <nav aria-label={labels.pagination} className="mt-14 flex flex-wrap items-center justify-center gap-2">
          <Button variant="ghost" disabled={!canGoPrevious} onClick={() => handlePageChange(currentPage - 1)}>
            {labels.previous}
          </Button>
          {getPageNumbers.map((page, index) =>
            page === "ellipsis" ? (
              <span key={`e-${index}`} aria-hidden="true" className="px-2 text-muted-ink">
                …
              </span>
            ) : (
              <button
                key={page}
                type="button"
                aria-label={labels.page.replace("{n}", String(page))}
                aria-current={page === currentPage ? "page" : undefined}
                onClick={() => handlePageChange(page)}
                className={cn(
                  "min-h-11 min-w-11 rounded-md font-semibold",
                  page === currentPage ? "bg-heart-ink text-white" : "text-ink hover:bg-mist",
                )}
              >
                {page}
              </button>
            ),
          )}
          <Button variant="ghost" disabled={!canGoNext} onClick={() => handlePageChange(currentPage + 1)}>
            {labels.next}
          </Button>
        </nav>
      )}
    </>
  )
}
