import { describe, expect, it } from "vitest"
import { partnerProfile } from "@/lib/partners-content"

describe("partnerProfile", () => {
  it("finds Yaoundé II under its French and English CMS names", () => {
    for (const name of ["Université de Yaoundé", "University Of Yaounde", " university of yaoundé "]) {
      const profile = partnerProfile(name)
      expect(profile?.group).toBe("academic")
      expect(profile?.name?.fr).toBe("Université de Yaoundé II")
    }
  })

  it("matches without case or accents, and returns nothing for an unknown partner", () => {
    expect(partnerProfile("AFRILAND FIRST BANK")?.group).toBe("financial")
    expect(partnerProfile("Somebody Else")).toBeUndefined()
  })
})
