import { describe, expect, it } from "vitest"
import { locales } from "@/lib/i18n"
import { ROUTES, href, localizePath, routeKeyForSegment, routeRedirects, routeRewrites } from "@/lib/routes"

describe("route map", () => {
  it("builds visitor URLs per language", () => {
    expect(href("fr", "home")).toBe("/fr")
    expect(href("fr", "about")).toBe("/fr/a-propos")
    expect(href("en", "news", "my-post")).toBe("/en/news/my-post")
    expect(href("fr", "news", "my-post")).toBe("/fr/actualites/my-post")
  })

  it("localizes folder paths and already-localized paths", () => {
    expect(localizePath("/", "fr")).toBe("/fr")
    expect(localizePath("/about", "fr")).toBe("/fr/a-propos")
    expect(localizePath("/fr/a-propos", "en")).toBe("/en/about")
    expect(localizePath("/en/blog/x", "fr")).toBe("/fr/actualites/x")
    expect(localizePath("/unknown/page", "fr")).toBe("/fr/unknown/page")
  })

  it("recognises folders and every language's slug", () => {
    expect(routeKeyForSegment("blog")).toBe("news")
    expect(routeKeyForSegment("actualites")).toBe("news")
    expect(routeKeyForSegment("a-propos")).toBe("about")
    expect(routeKeyForSegment("nope")).toBeUndefined()
  })

  it("uses unique slugs per language", () => {
    for (const locale of locales) {
      const slugs = Object.values(ROUTES).map((r) => r.slugs[locale]).filter(Boolean)
      expect(new Set(slugs).size, locale).toBe(slugs.length)
    }
  })

  it("never redirects a URL that a rewrite serves (no redirect loops)", () => {
    const rewriteSources = new Set(routeRewrites().map((r) => r.source))
    const redirectSources = routeRedirects().map((r) => r.source)
    for (const source of redirectSources) expect(rewriteSources.has(source), source).toBe(false)
  })

  it("redirects old URLs to the localized ones", () => {
    const redirects = routeRedirects()
    const find = (source: string) => redirects.find((r) => r.source === source)?.destination
    expect(find("/fr/about")).toBe("/fr/a-propos")
    expect(find("/fr/blog/:path*")).toBe("/fr/actualites/:path*")
    expect(find("/en/blog")).toBe("/en/news")
    expect(find("/en/a-propos")).toBe("/en/about")
    expect(find("/en/about")).toBeUndefined()
  })

  it("rewrites localized slugs to their folder", () => {
    const rewrites = routeRewrites()
    const find = (source: string) => rewrites.find((r) => r.source === source)?.destination
    expect(find("/fr/a-propos")).toBe("/fr/about")
    expect(find("/en/news/:path*")).toBe("/en/blog/:path*")
    expect(find("/en/about")).toBeUndefined()
  })
})
