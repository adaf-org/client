import { describe, expect, it } from "vitest"
import { isFiltered, newsSearch, pageNumbers, parseNewsQuery, selectNews } from "@/lib/news"
import type { BlogPost } from "@/types"

function post(id: number, overrides: Partial<BlogPost> = {}): BlogPost {
  return {
    id,
    slug: `post-${id}`,
    title: `Post ${id}`,
    description: "",
    tag: "",
    author_name: "",
    author_image: null,
    post_image: null,
    post_content: "",
    published_at: `2026-01-${String(id).padStart(2, "0")}T10:00:00.000Z`,
    created_at: null,
    ...overrides,
  }
}

describe("parseNewsQuery", () => {
  it("defaults to page 1 with no search or topic", () => {
    expect(parseNewsQuery({})).toEqual({ q: "", topic: "", page: 1 })
  })

  it("reads, trims and bounds the values", () => {
    expect(parseNewsQuery({ q: "  muffa ", topic: "Microfinance", page: "3" })).toEqual({
      q: "muffa",
      topic: "Microfinance",
      page: 3,
    })
    expect(parseNewsQuery({ q: "x".repeat(300) }).q).toHaveLength(100)
  })

  it("ignores invalid pages and repeated parameters", () => {
    expect(parseNewsQuery({ page: "0" }).page).toBe(1)
    expect(parseNewsQuery({ page: "-2" }).page).toBe(1)
    expect(parseNewsQuery({ page: "abc" }).page).toBe(1)
    expect(parseNewsQuery({ q: ["first", "second"] }).q).toBe("first")
  })
})

describe("newsSearch", () => {
  it("leaves defaults out", () => {
    expect(newsSearch({})).toBe("")
    expect(newsSearch({ q: "", topic: "", page: 1 })).toBe("")
  })

  it("encodes the set values", () => {
    expect(newsSearch({ q: "crédit agricole", topic: "Événement", page: 2 })).toBe(
      "?q=cr%C3%A9dit+agricole&topic=%C3%89v%C3%A9nement&page=2",
    )
  })
})

describe("isFiltered", () => {
  it("is true only for a search or a topic", () => {
    expect(isFiltered({ q: "", topic: "", page: 4 })).toBe(false)
    expect(isFiltered({ q: "a", topic: "", page: 1 })).toBe(true)
    expect(isFiltered({ q: "", topic: "b", page: 1 })).toBe(true)
  })
})

describe("selectNews", () => {
  const posts = Array.from({ length: 20 }, (_, i) => post(i + 1, { tag: i % 2 ? "Événement" : "Microfinance" }))

  it("sorts newest first and pages", () => {
    const first = selectNews(posts, { q: "", topic: "", page: 1 })
    expect(first.items.map((p) => p.id)).toEqual([20, 19, 18, 17, 16, 15, 14, 13, 12])
    expect(first.totalPages).toBe(3)
    expect(first.total).toBe(20)
    expect(selectNews(posts, { q: "", topic: "", page: 3 }).items.map((p) => p.id)).toEqual([2, 1])
  })

  it("keeps an out-of-range page within the last page", () => {
    const sel = selectNews(posts, { q: "", topic: "", page: 99 })
    expect(sel.page).toBe(3)
    expect(sel.items).toHaveLength(2)
  })

  it("filters by topic, ignoring case and accents", () => {
    const sel = selectNews(posts, { q: "", topic: "evenement", page: 1 })
    expect(sel.matching).toBe(10)
    expect(sel.items.every((p) => p.tag === "Événement")).toBe(true)
  })

  it("searches title, summary, author and body, ignoring accents", () => {
    const list = [
      post(1, { title: "Assemblée générale de la MUFFA" }),
      post(2, { description: "Un crédit pour les coopératives" }),
      post(3, { author_name: "Équipe ADAF" }),
      post(4, { post_content: "Rien à voir" }),
    ]
    expect(selectNews(list, { q: "assemblee", topic: "", page: 1 }).items.map((p) => p.id)).toEqual([1])
    expect(selectNews(list, { q: "CREDIT", topic: "", page: 1 }).items.map((p) => p.id)).toEqual([2])
    expect(selectNews(list, { q: "equipe", topic: "", page: 1 }).items.map((p) => p.id)).toEqual([3])
  })

  it("matches every word of the search, in any order and across fields", () => {
    const list = [post(1, { title: "Assemblée générale de la MUFFA", author_name: "Équipe ADAF" }), post(2)]
    expect(selectNews(list, { q: "muffa assemblee", topic: "", page: 1 }).items.map((p) => p.id)).toEqual([1])
    expect(selectNews(list, { q: "assemblee adaf", topic: "", page: 1 }).items.map((p) => p.id)).toEqual([1])
    expect(selectNews(list, { q: "assemblee douala", topic: "", page: 1 }).items).toEqual([])
  })

  it("lists distinct topics, newest first", () => {
    expect(selectNews(posts, { q: "", topic: "", page: 1 }).topics).toEqual(["Événement", "Microfinance"])
  })

  it("reports one empty page when nothing matches", () => {
    const sel = selectNews(posts, { q: "introuvable", topic: "", page: 2 })
    expect(sel).toMatchObject({ items: [], page: 1, totalPages: 1, matching: 0, total: 20 })
  })
})

describe("pageNumbers", () => {
  it("lists every page up to five", () => {
    expect(pageNumbers(1, 1)).toEqual([1])
    expect(pageNumbers(2, 5)).toEqual([1, 2, 3, 4, 5])
  })

  it("puts gaps around the current page", () => {
    expect(pageNumbers(2, 10)).toEqual([1, 2, 3, 4, "gap", 10])
    expect(pageNumbers(5, 10)).toEqual([1, "gap", 4, 5, 6, "gap", 10])
    expect(pageNumbers(9, 10)).toEqual([1, "gap", 7, 8, 9, 10])
  })
})
