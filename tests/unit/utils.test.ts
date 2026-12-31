import { describe, expect, it } from "vitest"
import {
  buildLocaleAlternates,
  formatDate,
  getLocaleFromPathname,
  isPlaceholderHref,
  isUsableProfileUrl,
  localizeHref,
  resolveHref,
  splitContacts,
} from "@/lib/utils"

describe("formatDate", () => {
  it("writes the day first in both languages, as the texts do", () => {
    expect(formatDate("2026-12-22T12:00:00Z", "en")).toBe("22 December 2026")
    expect(formatDate("2026-12-22T12:00:00Z", "fr")).toBe("22 décembre 2026")
  })

  it("returns nothing for a missing or invalid date", () => {
    expect(formatDate(null, "en")).toBe("")
    expect(formatDate("not a date", "en")).toBe("")
  })
})

describe("CMS link helpers", () => {
  it("treats null, empty and '#' as placeholder links", () => {
    for (const href of [null, undefined, "", "  ", "#", " # "]) expect(isPlaceholderHref(href)).toBe(true)
    expect(isPlaceholderHref("/partners")).toBe(false)
    expect(isPlaceholderHref("#section")).toBe(false)
  })

  it("falls back only for placeholder links", () => {
    expect(resolveHref("#", "/partners")).toBe("/partners")
    expect(resolveHref(null, "/partners")).toBe("/partners")
    expect(resolveHref(" /about ", "/partners")).toBe("/about")
  })

  it("accepts only profile URLs that point at a page", () => {
    expect(isUsableProfileUrl("https://linkedin.com/in/someone")).toBe(true)
    expect(isUsableProfileUrl("https://linkedin.com")).toBe(false)
    expect(isUsableProfileUrl("https://linkedin.com/")).toBe(false)
    expect(isUsableProfileUrl("#")).toBe(false)
    expect(isUsableProfileUrl("not a url")).toBe(false)
  })

  it("splits several phones or emails held in one CMS field", () => {
    expect(splitContacts("+237 222 20 07 67 / +237 600 00 00 00")).toEqual([
      "+237 222 20 07 67",
      "+237 600 00 00 00",
    ])
    expect(splitContacts("a@x.cm, b@x.cm; c@x.cm")).toEqual(["a@x.cm", "b@x.cm", "c@x.cm"])
    expect(splitContacts(null)).toEqual([])
  })
})

describe("locale helpers", () => {
  it("prefixes internal links with the locale and leaves others alone", () => {
    expect(localizeHref("/partners", "fr")).toBe("/fr/partenaires")
    expect(localizeHref("/en/partners", "fr")).toBe("/fr/partenaires")
    expect(localizeHref("/blog/my-post?x=1", "fr")).toBe("/fr/actualites/my-post?x=1")
    expect(localizeHref("/partners#product", "en")).toBe("/en/partners#product")
    expect(localizeHref("#footer", "fr")).toBe("#footer")
    expect(localizeHref("https://example.org/x", "fr")).toBe("https://example.org/x")
    expect(localizeHref("mailto:a@b.cm", "fr")).toBe("mailto:a@b.cm")
  })

  it("reads the locale from a pathname", () => {
    expect(getLocaleFromPathname("/fr/about")).toBe("fr")
    expect(getLocaleFromPathname("/en")).toBe("en")
    expect(["fr", "en"]).toContain(getLocaleFromPathname("/de/about"))
  })

  it("builds canonical and hreflang alternates for a page", () => {
    const alternates = buildLocaleAlternates("fr", "/about")
    expect(alternates.canonical).toBe("/fr/a-propos")
    expect(alternates.languages.fr).toBe("/fr/a-propos")
    expect(alternates.languages.en).toBe("/en/about")
    expect(["/fr/a-propos", "/en/about"]).toContain(alternates.languages["x-default"])
  })
})
