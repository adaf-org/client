/**
 * Route map: each page's URL segment per language.
 *
 * Pages live under app/[locale]/<folder>. Visitors see a localized slug
 * (/fr/a-propos, /en/about); next.config.ts rewrites the slug to the folder
 * and 301-redirects any other spelling (/fr/about, /en/blog) to it.
 *
 * Code and the CMS keep writing internal links with the folder path
 * ("/about", "/partners#product", "/blog/my-post"): localizePath() turns
 * them into the visitor's URL, and LocalizedLink / the navbar call it.
 *
 * Relative imports only: next.config.ts imports this file.
 */
import { locales, type Locale } from "./i18n"

interface RouteDef {
  /** Folder under app/[locale] ("" for the home page). */
  folder: string
  /** URL segment shown to visitors, per language. */
  slugs: Record<Locale, string>
}

export const ROUTES = {
  home: { folder: "", slugs: { en: "", fr: "" } },
  about: { folder: "about", slugs: { en: "about", fr: "a-propos" } },
  projects: { folder: "projects", slugs: { en: "projects", fr: "projets" } },
  impact: { folder: "impact", slugs: { en: "impact", fr: "impact" } },
  partners: { folder: "partners", slugs: { en: "partners", fr: "partenaires" } },
  news: { folder: "blog", slugs: { en: "news", fr: "actualites" } },
  engage: { folder: "get-involved", slugs: { en: "get-involved", fr: "s-engager" } },
  donate: { folder: "donate", slugs: { en: "donate", fr: "faire-un-don" } },
  contact: { folder: "contact", slugs: { en: "contact", fr: "contact" } },
  legalNotice: { folder: "legal-notice", slugs: { en: "legal-notice", fr: "mentions-legales" } },
  privacy: { folder: "privacy", slugs: { en: "privacy", fr: "confidentialite" } },
  terms: { folder: "terms", slugs: { en: "terms-of-use", fr: "conditions-utilisation" } },
  cookies: { folder: "cookies", slugs: { en: "cookies", fr: "cookies" } },
  accessibility: { folder: "accessibility", slugs: { en: "accessibility", fr: "accessibilite" } },
} as const satisfies Record<string, RouteDef>

export type RouteKey = keyof typeof ROUTES

const routeEntries = Object.entries(ROUTES) as [RouteKey, RouteDef][]

/** The route whose folder or any localized slug is `segment`. */
export function routeKeyForSegment(segment: string | undefined): RouteKey | undefined {
  if (!segment) return undefined
  return routeEntries.find(([, def]) => def.folder === segment || Object.values(def.slugs).includes(segment))?.[0]
}

/** Visitor URL for a route, e.g. href("fr", "news", "my-post") → "/fr/actualites/my-post". */
export function href(locale: Locale, key: RouteKey, ...rest: string[]): string {
  const slug = ROUTES[key].slugs[locale]
  return "/" + [locale, slug, ...rest].filter(Boolean).join("/")
}

/**
 * Localize an internal path (with or without a leading locale): the first
 * segment is mapped through the route map, the rest is kept.
 * "/about" → "/fr/a-propos", "/en/blog/x" (fr) → "/fr/actualites/x".
 */
export function localizePath(pathname: string, locale: Locale): string {
  const segments = pathname.split("/").filter(Boolean)
  if (segments.length && (locales as readonly string[]).includes(segments[0])) segments.shift()

  const key = routeKeyForSegment(segments[0])
  if (key) segments[0] = ROUTES[key].slugs[locale]

  return "/" + [locale, ...segments].filter(Boolean).join("/")
}

type Rewrite = { source: string; destination: string }
type Redirect = Rewrite & { permanent: true }

/** Localized slug → folder, for next.config.ts rewrites. */
export function routeRewrites(): Rewrite[] {
  return routeEntries.flatMap(([, def]) =>
    locales.flatMap((locale) => {
      const slug = def.slugs[locale]
      if (!slug || slug === def.folder) return []
      return [
        { source: `/${locale}/${slug}`, destination: `/${locale}/${def.folder}` },
        { source: `/${locale}/${slug}/:path*`, destination: `/${locale}/${def.folder}/:path*` },
      ]
    }),
  )
}

/** Every other spelling of a page (folder, other languages' slugs) → this language's slug. */
export function routeRedirects(): Redirect[] {
  return routeEntries.flatMap(([, def]) =>
    locales.flatMap((locale) => {
      const target = def.slugs[locale]
      if (!target) return []
      const others = new Set([def.folder, ...Object.values(def.slugs)])
      others.delete(target)
      return [...others].flatMap((segment) => [
        { source: `/${locale}/${segment}`, destination: `/${locale}/${target}`, permanent: true as const },
        {
          source: `/${locale}/${segment}/:path*`,
          destination: `/${locale}/${target}/:path*`,
          permanent: true as const,
        },
      ])
    }),
  )
}
