import { describe, expect, it } from "vitest"
import { MODEL_TAGS, getTagsForModel } from "@/lib/cache"
import { CACHE_TAGS, getCacheTags } from "@/lib/contants"

describe("MODEL_TAGS", () => {
  it("maps every model to at least one known cache tag", () => {
    const knownTags = new Set<string>(Object.values(CACHE_TAGS))
    for (const [model, tags] of Object.entries(MODEL_TAGS)) {
      expect(tags.length, model).toBeGreaterThan(0)
      for (const tag of tags) expect(knownTags.has(tag), `${model} -> ${tag}`).toBe(true)
    }
  })

  it("covers every page-level fetch tag, so no page can go stale forever", () => {
    const mapped = new Set<string>(Object.values(MODEL_TAGS).flat())
    // The base tag (first entry) of every tag group used by the actions.
    const fetchBaseTags = Object.values(getCacheTags).map((build) => build("fr")[0])
    for (const tag of [...fetchBaseTags, CACHE_TAGS.LOCALES]) {
      expect(mapped.has(tag), tag).toBe(true)
    }
  })
})

describe("getTagsForModel", () => {
  it("returns the tags of a mapped model", () => {
    expect(getTagsForModel("client-home")).toEqual([CACHE_TAGS.HOME_PAGE])
  })

  it("returns null for unknown, non-string or prototype keys", () => {
    expect(getTagsForModel("not-a-model")).toBeNull()
    expect(getTagsForModel(undefined)).toBeNull()
    expect(getTagsForModel(42)).toBeNull()
    expect(getTagsForModel("toString")).toBeNull()
    expect(getTagsForModel("__proto__")).toBeNull()
  })
})
