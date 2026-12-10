import "server-only"
import { defaultLocale, locales, type Locale } from "@/lib/i18n"
import type frDictionary from "@/dictionaries/fr.json"

/**
 * UI strings. The type comes from the French file; tests/unit/i18n.test.ts
 * checks every other locale has exactly the same keys.
 */
export type Dictionary = typeof frDictionary

const dictionaries = Object.fromEntries(
  locales.map((locale) => [
    locale,
    () => import(`../dictionaries/${locale}.json`).then((module) => module.default as Dictionary),
  ]),
) as Record<Locale, () => Promise<Dictionary>>

export const getDictionary = async (locale: Locale): Promise<Dictionary> =>
  (dictionaries[locale] ?? dictionaries[defaultLocale])()
