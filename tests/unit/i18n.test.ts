import { describe, expect, it } from "vitest"
import en from "@/dictionaries/en.json"
import fr from "@/dictionaries/fr.json"
import { defaultLocale, isLocale, localeInfo, locales, localeStaticParams, toLocale } from "@/lib/i18n"

function keyPaths(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return [prefix]
  return Object.entries(value).flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k))
}

describe("i18n", () => {
  it("has a default locale that is one of the locales", () => {
    expect(locales).toContain(defaultLocale)
  })

  it("describes every locale", () => {
    for (const locale of locales) expect(localeInfo[locale].hreflang).toBeTruthy()
  })

  it("validates and normalises locale values", () => {
    expect(isLocale("fr")).toBe(true)
    expect(isLocale("de")).toBe(false)
    expect(isLocale(undefined)).toBe(false)
    expect(toLocale("de")).toBe(defaultLocale)
    expect(localeStaticParams()).toEqual(locales.map((locale) => ({ locale })))
  })

  it("keeps the dictionaries in sync (same keys in every language)", () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(fr).sort())
  })
})
