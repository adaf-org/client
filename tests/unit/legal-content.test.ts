import { describe, expect, it } from "vitest"
import { locales } from "@/lib/i18n"
import { LEGAL, LEGAL_KEYS, LEGAL_REVIEW, pendingPoints, publishedLegalKeys } from "@/lib/legal-content"
import { ROUTES, href } from "@/lib/routes"

describe("legal pages", () => {
  it("has a localized URL for every document", () => {
    expect(href("fr", "legalNotice")).toBe("/fr/mentions-legales")
    expect(href("en", "legalNotice")).toBe("/en/legal-notice")
    expect(href("fr", "privacy")).toBe("/fr/confidentialite")
    expect(href("fr", "terms")).toBe("/fr/conditions-utilisation")
    expect(href("fr", "accessibility")).toBe("/fr/accessibilite")
    for (const key of LEGAL_KEYS) expect(ROUTES[key]).toBeDefined()
  })

  it("keeps the French and English texts in step", () => {
    for (const key of LEGAL_KEYS) {
      const [fr, en] = locales.map((locale) => LEGAL[locale][key])
      expect(en.sections.length, key).toBe(fr.sections.length)
      fr.sections.forEach((section, index) => {
        expect(en.sections[index].blocks.map(Object.keys), `${key} › ${section.heading}`).toEqual(
          section.blocks.map(Object.keys),
        )
      })
    }
  })

  it("cannot mark a document validated with a point left open or no date", () => {
    for (const key of LEGAL_KEYS) {
      const { status, updatedOn } = LEGAL_REVIEW[key]
      if (status !== "validated") continue
      expect(pendingPoints([key]), key).toEqual([])
      expect(updatedOn, key).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it("publishes only the validated documents", () => {
    const published = publishedLegalKeys()
    for (const key of LEGAL_KEYS) expect(published.includes(key), key).toBe(LEGAL_REVIEW[key].status === "validated")
  })

  it("names every third party the site sends visitor data to", () => {
    for (const locale of locales) {
      const privacy = JSON.stringify(LEGAL[locale].privacy.sections.flatMap((s) => s.blocks))
      for (const provider of ["Vercel", "Hostinger", "Cloudinary", "OpenStreetMap"]) expect(privacy, locale).toContain(provider)
    }
  })
})
