import type { BlogPost } from "@/types"

/**
 * News list state, read from the URL (?q=…&topic=…&page=…) and applied on the
 * server, so the list works without JavaScript and every page has its own
 * link. The CMS still sends all posts at once; once there are many, the same
 * query moves to the CMS (filters + pagination) without changing the URL.
 */

export const NEWS_PAGE_SIZE = 9

export interface NewsQuery {
  /** Free-text search, trimmed; "" when none. */
  q: string
  /** Topic (the post's tag), as written in the CMS; "" for all. */
  topic: string
  /** 1-based page number. */
  page: number
}

export type SearchParams = Record<string, string | string[] | undefined>

const MAX_QUERY_LENGTH = 100

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? ""
}

export function parseNewsQuery(params: SearchParams): NewsQuery {
  const page = Number.parseInt(first(params.page), 10)
  return {
    q: first(params.q).trim().slice(0, MAX_QUERY_LENGTH),
    topic: first(params.topic).trim().slice(0, MAX_QUERY_LENGTH),
    page: Number.isFinite(page) && page > 0 ? page : 1,
  }
}

/** True when the visitor is searching or filtering (not just paging). */
export function isFiltered(query: NewsQuery): boolean {
  return Boolean(query.q || query.topic)
}

/** Query string for a list URL, defaults left out: "" or "?topic=x&page=2". */
export function newsSearch(query: Partial<NewsQuery>): string {
  const params = new URLSearchParams()
  if (query.q) params.set("q", query.q)
  if (query.topic) params.set("topic", query.topic)
  if (query.page && query.page > 1) params.set("page", String(query.page))
  const search = params.toString()
  return search ? `?${search}` : ""
}

function postTime(post: BlogPost): number {
  const iso = post.published_at ?? post.created_at
  const time = iso ? new Date(iso).getTime() : 0
  return Number.isNaN(time) ? 0 : time
}

/** Lower case without accents, so "evenement" finds "Événement". */
function fold(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
}

/** Every word of the search must appear somewhere in the post, in any order. */
function matches(post: BlogPost, query: NewsQuery): boolean {
  const words = fold(query.q).split(/\s+/).filter(Boolean)
  const text = fold([post.title, post.description, post.author_name, post.post_content].filter(Boolean).join(" "))
  const inText = words.every((word) => text.includes(word))
  const inTopic = !query.topic || fold(post.tag ?? "") === fold(query.topic)
  return inText && inTopic
}

export interface NewsSelection {
  /** Posts of the current page, newest first. */
  items: BlogPost[]
  /** Page actually shown: the requested one, kept within 1…totalPages. */
  page: number
  totalPages: number
  /** Posts matching the search and topic. */
  matching: number
  /** All posts. */
  total: number
  /** Distinct topics, in order of first appearance (newest posts first). */
  topics: string[]
  /** How many posts each topic has, keyed by the topic as listed in `topics`. */
  topicCounts: Record<string, number>
}

export function selectNews(posts: BlogPost[], query: NewsQuery, pageSize = NEWS_PAGE_SIZE): NewsSelection {
  const sorted = [...posts].sort((a, b) => postTime(b) - postTime(a))
  const topics = Array.from(new Set(sorted.map((p) => p.tag?.trim()).filter((t): t is string => Boolean(t))))
  const topicCounts = Object.fromEntries(
    topics.map((topic) => [topic, sorted.filter((p) => fold(p.tag ?? "") === fold(topic)).length]),
  )
  const matching = sorted.filter((post) => matches(post, query))
  const totalPages = Math.max(1, Math.ceil(matching.length / pageSize))
  const page = Math.min(query.page, totalPages)
  const start = (page - 1) * pageSize

  return {
    items: matching.slice(start, start + pageSize),
    page,
    totalPages,
    matching: matching.length,
    total: posts.length,
    topics,
    topicCounts,
  }
}

/** Page numbers to show, with gaps: [1, "gap", 4, 5, 6, "gap", 10]. */
export function pageNumbers(page: number, totalPages: number): (number | "gap")[] {
  if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1)
  if (page <= 3) return [1, 2, 3, 4, "gap", totalPages]
  if (page >= totalPages - 2) return [1, "gap", totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
  return [1, "gap", page - 1, page, page + 1, "gap", totalPages]
}

/** Reading time in whole minutes at 200 words a minute, at least 1. */
export function readingMinutes(text: string | null | undefined): number {
  const words = (text ?? "").trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}
