/**
 * The site's languages: the single source of truth. Routing (proxy.ts),
 * static params, hreflang, the sitemap and the dictionaries all read from
 * here. To add a language: add it below, add dictionaries/<code>.json,
 * and enable the locale in Strapi.
 */
export const locales = ["en", "fr"] as const

export type Locale = (typeof locales)[number]

/** Used when the URL or the browser doesn't tell us the visitor's language. */
export const defaultLocale: Locale = "en"

export const localeInfo: Record<Locale, { name: string; nativeName: string; hreflang: string }> = {
  en: { name: "English", nativeName: "English", hreflang: "en" },
  fr: { name: "French", nativeName: "Français", hreflang: "fr" },
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value)
}

/** The value as a Locale, or the default locale. */
export function toLocale(value: string | null | undefined): Locale {
  return isLocale(value) ? value : defaultLocale
}

/** `generateStaticParams` result for the `[locale]` segment. */
export function localeStaticParams(): { locale: Locale }[] {
  return locales.map((locale) => ({ locale }))
}
