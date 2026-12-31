import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { defaultLocale, isLocale, localeInfo, locales, toLocale, type Locale } from "@/lib/i18n"
import { localizePath } from "@/lib/routes"
import { clientEnv } from "@/lib/env"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formats an ISO date string into a readable localized date, e.g., "10 July 2025".
 * English uses the day-month-year order of the texts (en-GB), not "July 10, 2025".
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
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale, fmt).format(date)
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

/**
 * Map search link for a postal address. The P.O. box is dropped (maps cannot
 * place it); landmarks such as "(opposite the World Bank)" are kept.
 */
export function mapSearchUrl(address: string): string {
  const place = address.replace(/^\s*(?:B\.?\s?P\.?|P\.?\s?O\.?\s?Box)\s*[\d\s]+,\s*/i, "").trim()
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`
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

  const url = new URL(raw, clientEnv.CLIENT_URL)
  return `${localizePath(url.pathname, toLocale(locale))}${url.search}${url.hash}`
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
    canonical: localizePath(pathSuffix, toLocale(locale)),
    languages: {
      ...Object.fromEntries(locales.map((l) => [localeInfo[l].hreflang, localizePath(pathSuffix, l)])),
      "x-default": localizePath(pathSuffix, defaultLocale),
    },
  }
}
