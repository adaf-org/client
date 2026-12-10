import { CACHE_TAGS } from "@/lib/contants"

/**
 * Which cache tags to refresh when the CMS reports a change to a model
 * (the `model` field of Strapi's webhook payload, i.e. the content type's
 * singular name).
 *
 * Every CMS fetch is tagged with its base tag (getCacheTags returns the base
 * tag plus a per-locale one), so refreshing the base tag covers both locales.
 *
 * When a new content type is added in Strapi, add one line here. If other
 * pages display that content (e.g. partners shown on project pages), list
 * their tags too.
 */
export const MODEL_TAGS = {
  "client-global": [CACHE_TAGS.GLOBAL_DATA],
  "client-home": [CACHE_TAGS.HOME_PAGE],
  "client-about": [CACHE_TAGS.ABOUT_PAGE],
  "client-partner": [CACHE_TAGS.PARTNERS_PAGE],
  "client-blog": [CACHE_TAGS.BLOG_PAGE],
  "client-post": [CACHE_TAGS.BLOG_POSTS],
  locale: [CACHE_TAGS.LOCALES],
  language: [CACHE_TAGS.LOCALES],
} as const satisfies Record<string, readonly string[]>

export type CmsModel = keyof typeof MODEL_TAGS

/** Tags to refresh for a CMS model, or null if the model is not mapped. */
export function getTagsForModel(model: unknown): readonly string[] | null {
  if (typeof model !== "string" || !Object.hasOwn(MODEL_TAGS, model)) return null
  return MODEL_TAGS[model as CmsModel]
}
