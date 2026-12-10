import { describe, expect, it } from "vitest"
import { typeset } from "@/lib/typography"

describe("typeset", () => {
  it("keeps thousands groups together", () => {
    expect(typeset("touche 148 176 personnes")).toBe("touche 148\u202f176 personnes")
    expect(typeset("2 915 000")).toBe("2\u202f915\u202f000")
  })

  it("applies French spacing before punctuation and inside guillemets", () => {
    expect(typeset("Prêt ? Oui ! Note : ok ; fin")).toBe("Prêt\u202f? Oui\u202f! Note\u00a0: ok\u202f; fin")
    expect(typeset("« Le Défi du Pauvre »")).toBe("«\u00a0Le Défi du Pauvre\u00a0»")
  })

  it("leaves English and empty text alone", () => {
    expect(typeset("Ready? It reaches 148,176 people: great.")).toBe("Ready? It reaches 148,176 people: great.")
    expect(typeset(null)).toBe("")
  })
})
