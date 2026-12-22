import { describe, expect, it } from "vitest"
import { cmsCopy, reviseCmsCopy } from "@/lib/cms-copy"

describe("reworked French for CMS texts", () => {
  it("replaces a known CMS text, even with stray spaces", () => {
    expect(cmsCopy("Nous Autonomisons Ensemble ")).toBe("Agir ensemble")
  })

  it("matches a CMS text that has a no-break space before its question mark", () => {
    expect(cmsCopy("Prêt à soutenir le développement communautaire\u00a0?")).toBe("Vous souhaitez soutenir le développement local ?")
  })

  it("keeps any other text as is", () => {
    expect(cmsCopy("We Empower Together")).toBe("We Empower Together")
  })

  it("replaces strings deep in a CMS response and keeps the other values", () => {
    const response = {
      hero: { title: "Nous Autonomisons Ensemble", image: { url: "/a.jpg", width: 800 } },
      stats: [{ label: "Micro-entreprises financées par MITFUND", value: "500+" }],
      visible: true,
      empty: null,
    }
    expect(reviseCmsCopy(response)).toEqual({
      hero: { title: "Agir ensemble", image: { url: "/a.jpg", width: 800 } },
      stats: [{ label: "Microentreprises financées par le MITFUND", value: "500+" }],
      visible: true,
      empty: null,
    })
  })
})
