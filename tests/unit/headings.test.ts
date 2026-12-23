import { describe, expect, it } from "vitest"
import { headingId, markdownHeadings } from "@/lib/headings"
import { readingMinutes } from "@/lib/news"

describe("headingId", () => {
  it("drops accents and punctuation", () => {
    expect(headingId("Des services pour toute la communauté")).toBe("des-services-pour-toute-la-communaute")
    expect(headingId("L'apport du PAD-MC²/MUFFA")).toBe("l-apport-du-pad-mc2-muffa")
  })

  it("never returns an empty id", () => {
    expect(headingId("« »")).toBe("section")
  })
})

describe("markdownHeadings", () => {
  it("lists second-level headings only, in order", () => {
    const md = "Intro\n\n## Dix-sept ans de croissance\n\ntext\n\n### Detail\n\n## Le **maïs** retenu\n"
    expect(markdownHeadings(md)).toEqual([
      { id: "dix-sept-ans-de-croissance", text: "Dix-sept ans de croissance" },
      { id: "le-mais-retenu", text: "Le maïs retenu" },
    ])
  })

  it("skips headings inside code blocks", () => {
    expect(markdownHeadings("```\n## not a heading\n```\n## Real")).toEqual([{ id: "real", text: "Real" }])
  })

  it("handles empty content", () => {
    expect(markdownHeadings(null)).toEqual([])
  })
})

describe("readingMinutes", () => {
  it("counts 200 words a minute, at least one", () => {
    expect(readingMinutes("")).toBe(1)
    expect(readingMinutes(Array(401).fill("mot").join(" "))).toBe(3)
  })
})
