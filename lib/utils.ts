import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { defaultLocale, isLocale, localeInfo, locales, type Locale } from "@/lib/i18n"
import { clientEnv } from "@/lib/env"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Calculate the estimated reading time for a given text
 * 
 * @param text - The text content to analyze
 * @returns A formatted string indicating the reading time (e.g., "3 min read")
 * 
 * @example
 * ```typescript
 * const blogContent = "Your long blog post content here..."
 * const readingTime = calculateReadingTime(blogContent)
 * console.log(readingTime) // "5 min read"
 * ```
 */
export function calculateReadingTime(text: string): string {
  const wordsPerMinute = 200
  const words = text.trim().split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  
  if (minutes === 1) {
    return "1 min read"
  }
  
  return `${minutes} min read`
}

/**
 * Formats an ISO date string into a readable localized date, e.g., "July 10, 2025"
 */
export function formatDate(
  dateString: string | null,
  locale: string = 'en',
  options?: Intl.DateTimeFormatOptions
): string {
  if (!dateString) return ""
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return ""
  const fmt: Intl.DateTimeFormatOptions = options ?? { year: 'numeric', month: 'long', day: 'numeric' }
  return new Intl.DateTimeFormat(locale, fmt).format(date)
}

/**
 * Truncates text to fit within a specified number of lines with ellipsis
 * 
 * @param text - The text content to truncate
 * @param maxLines - Maximum number of lines to display (default: 2)
 * @returns CSS classes and styles for line clamping
 * 
 * @example
 * ```typescript
 * const titleClasses = getTruncatedTextClasses("Very long title that might overflow", 2)
 * // Returns classes for 2-line truncation with ellipsis
 * ```
 */
export function getTruncatedTextClasses(maxLines: number = 2): string {
  return `line-clamp-${maxLines} overflow-hidden text-ellipsis`
}

/**
 * Creates inline styles for text truncation when Tailwind line-clamp is not available
 * 
 * @param maxLines - Maximum number of lines to display (default: 2)
 * @returns Inline style object for text truncation
 */
export function getTruncatedTextStyles(maxLines: number = 2): React.CSSProperties {
  return {
    display: '-webkit-box',
    WebkitLineClamp: maxLines,
    WebkitBoxOrient: 'vertical' as const,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    wordWrap: 'break-word',
    hyphens: 'auto'
  }
}

/**
 * Title highlighting utilities
 */

export type HighlightStrategy =
  | { mode: 'index'; index: number } // highlight a single 1-based index
  | { mode: 'indices'; indices: number[] } // highlight specific 1-based indices
  | { mode: 'all' } // highlight all words
  | { mode: 'allExceptIndices'; indices: number[] } // highlight all except these 1-based indices
  | { mode: 'includeWords'; words: string[]; caseSensitive?: boolean }
  | { mode: 'excludeWords'; words: string[]; caseSensitive?: boolean }
  | { mode: 'regex'; pattern: RegExp } // per-word regex test
  | { mode: 'everyNth'; n: number; offset?: number } // highlight every n-th word (1-based), optional offset

export interface HighlightedPart {
  text: string
  isWord: boolean
  index?: number // 1-based index for words only
  highlight: boolean
}

type Token = { text: string; isWord: boolean; wordIndex?: number }

/**
 * Splits a title into word and separator tokens while preserving spacing and punctuation.
 * Supports basic latin letters plus common accented letters and digits.
 */
function tokenizeTitle(title: string | null | undefined): Token[] {
  const tokens: Token[] = []
  // Word characters: letters (basic latin + accents) and digits; everything else treated as separator
  const re = /([A-Za-zÀ-ÖØ-öø-ÿ0-9]+|[^A-Za-zÀ-ÖØ-öø-ÿ0-9]+)/g
  const safeTitle = title ?? ""
  const parts = safeTitle.match(re) ?? [safeTitle]
  let wordCount = 0
  for (const part of parts) {
    const isWord = /[A-Za-zÀ-ÖØ-öø-ÿ0-9]/.test(part)
    if (isWord) {
      wordCount += 1
      tokens.push({ text: part, isWord, wordIndex: wordCount })
    } else {
      tokens.push({ text: part, isWord })
    }
  }
  return tokens
}

function normalizeWord(word: string, caseSensitive?: boolean): string {
  return caseSensitive ? word : word.toLowerCase()
}

function shouldHighlightWord(wordRaw: string, wordIndex1: number, strategy: HighlightStrategy): boolean {
  switch (strategy.mode) {
    case 'index':
      return wordIndex1 === strategy.index
    case 'indices':
      return strategy.indices.includes(wordIndex1)
    case 'all':
      return true
    case 'allExceptIndices':
      return !strategy.indices.includes(wordIndex1)
    case 'includeWords': {
      const set = new Set(strategy.words.map(w => normalizeWord(w, strategy.caseSensitive)))
      return set.has(normalizeWord(wordRaw, strategy.caseSensitive))
    }
    case 'excludeWords': {
      const set = new Set(strategy.words.map(w => normalizeWord(w, strategy.caseSensitive)))
      return !set.has(normalizeWord(wordRaw, strategy.caseSensitive))
    }
    case 'regex':
      return strategy.pattern.test(wordRaw)
    case 'everyNth': {
      const offset = strategy.offset ?? 1 // 1-based first highlight index by default
      if (strategy.n <= 0) return false
      // Highlight if (index - offset) is divisible by n and index >= offset
      const diff = wordIndex1 - offset
      return diff >= 0 && diff % strategy.n === 0
    }
    default:
      return false
  }
}

/**
 * Returns an array of parts describing which segments of the title should be highlighted.
 * - Word indices are 1-based (first word is index 1).
 * - Non-word separators (spaces, punctuation) are preserved with highlight=false.
 */
export function getHighlightedTitleParts(title: string | null | undefined, strategy: HighlightStrategy): HighlightedPart[] {
  const tokens = tokenizeTitle(title)
  return tokens.map(t => {
    if (!t.isWord || !t.wordIndex) {
      return { text: t.text, isWord: false, highlight: false }
    }
    return {
      text: t.text,
      isWord: true,
      index: t.wordIndex,
      highlight: shouldHighlightWord(t.text, t.wordIndex, strategy),
    }
  })
}

// -----------------------------
// Locale-aware link utilities
// -----------------------------

/** Returns true for external or non-http paths that should not be localized */
export function isExternalUrl(href: string): boolean {
  const lower = href.toLowerCase().trim()
  return (
    lower.startsWith("http://") ||
    lower.startsWith("https://") ||
    lower.startsWith("mailto:") ||
    lower.startsWith("tel:") ||
    lower.startsWith("data:") ||
    lower.startsWith("javascript:")
  )
}

/**
 * True when a CMS link points nowhere: null, empty or "#".
 * The CMS stores "#" for links that have not been set yet.
 */
export function isPlaceholderHref(href: string | null | undefined): boolean {
  const value = href?.trim()
  return !value || value === "#"
}

/** Returns the CMS href, or `fallback` when the CMS link is a placeholder. */
export function resolveHref(href: string | null | undefined, fallback: string): string {
  return isPlaceholderHref(href) ? fallback : href!.trim()
}

/**
 * True for an external profile URL that points at an actual page,
 * e.g. "https://linkedin.com/in/someone" but not "https://linkedin.com".
 */
export function isUsableProfileUrl(url: string | null | undefined): boolean {
  if (isPlaceholderHref(url)) return false
  try {
    const parsed = new URL(url!.trim())
    return parsed.pathname.replace(/\/+$/, "") !== "" || parsed.search !== ""
  } catch {
    return false
  }
}

/** Splits a CMS contact field holding several phones or emails separated by "/", "," or ";". */
export function splitContacts(value: string | null | undefined): string[] {
  return (value ?? "").split(/[\/,;]/).map((v) => v.trim()).filter(Boolean)
}

/** Extract the locale from a pathname like "/fr/partners". Falls back to the default locale. */
export function getLocaleFromPathname(pathname: string): Locale {
  const maybeLocale = pathname.split("/").filter(Boolean)[0]
  return isLocale(maybeLocale) ? maybeLocale : defaultLocale
}

/**
 * Prefix an internal href with the provided locale.
 * - Keeps anchors (e.g. "#section") unchanged
 * - Leaves external URLs as-is
 * - Normalizes already-localized paths to the target locale
 * - Preserves query string and hash
 */
export function localizeHref(href: string, locale: string): string {
  const raw = href.trim()
  if (!raw) return `/${locale}`
  if (raw.startsWith("#")) return raw
  if (isExternalUrl(raw)) return raw

  const base = clientEnv.CLIENT_URL
  const url = new URL(raw, base)
  const pathname = url.pathname
  const segments = pathname.split("/").filter(Boolean)

  if (segments.length > 0 && isLocale(segments[0])) {
    segments.shift()
  }

  const normalizedPath = segments.length ? `/${segments.join('/')}` : ""
  const localized = `/${locale}${normalizedPath || ""}`
  return `${localized}${url.search}${url.hash}`
}

/**
 * Builds a page's `alternates` metadata: a self-referencing canonical for the
 * current locale plus hreflang entries for every locale of the same page.
 *
 * Next.js does not deep-merge `alternates` between a layout and a page — a
 * page that sets its own `alternates.canonical` replaces the parent's
 * `alternates.languages` (hreflang) entirely instead of merging with it. Any
 * page-level `generateMetadata` that needs a canonical must go through this
 * helper (or otherwise repeat `languages` itself) or hreflang silently
 * disappears from that route.
 *
 * @param locale - the current page's locale
 * @param pathSuffix - the locale-independent part of the path, e.g. "/about" (default "" for the homepage)
 */
export function buildLocaleAlternates(
  locale: string,
  pathSuffix: string = "",
): { canonical: string; languages: Record<string, string> } {
  return {
    canonical: `/${locale}${pathSuffix}`,
    languages: {
      ...Object.fromEntries(locales.map((l) => [localeInfo[l].hreflang, `/${l}${pathSuffix}`])),
      "x-default": `/${defaultLocale}${pathSuffix}`,
    },
  }
}
