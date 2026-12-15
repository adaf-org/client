import { describe, expect, it } from "vitest"
import { locales } from "@/lib/i18n"
import { LEGAL, LEGAL_KEYS, LEGAL_STATUS, LEGAL_UPDATED_ON, pendingPoints } from "@/lib/legal-content"
import { ROUTES, href } from "@/lib/routes"

describe("legal pages", () => {
  it("has a localized URL for every document", () => {
    expect(href("fr", "legalNotice")).toBe("/fr/mentions-legales")
    expect(href("en", "legalNotice")).toBe("/en/legal-notice")
    expect(href("fr", "privacy")).toBe("/fr/confidentialite")
    expect(href("fr", "terms")).toBe("/fr/conditions-utilisation")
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

  it("lists the points ADAF must complete while the texts are drafts", () => {
    if (LEGAL_STATUS === "draft") expect(pendingPoints().length).toBeGreaterThan(0)
  })

  it("cannot be marked validated with a point left open or no date", () => {
    if (LEGAL_STATUS !== "validated") return
    expect(pendingPoints()).toEqual([])
    expect(LEGAL_UPDATED_ON).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it("names every third party the site sends visitor data to", () => {
    for (const locale of locales) {
      const privacy = JSON.stringify(LEGAL[locale].privacy.sections.flatMap((s) => s.blocks))
      for (const provider of ["Vercel", "Hostinger", "Cloudinary", "OpenStreetMap"]) expect(privacy, locale).toContain(provider)
    }
  })
})
