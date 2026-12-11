import { describe, expect, it } from "vitest"
import { REGIONS } from "@/lib/cameroon-regions"
import { IMPACT_PROJECTS, regionPresence, unmappedCities } from "@/lib/impact"
import { MUFFA_AGENCIES } from "@/lib/muffa"

describe("impact data", () => {
  it("maps every MUFFA city to a region", () => {
    expect(unmappedCities()).toEqual([])
  })

  it("counts every MUFFA unit once, across the 10 regions", () => {
    const presence = regionPresence()
    expect(presence).toHaveLength(10)
    expect(presence.reduce((sum, region) => sum + region.muffaUnits, 0)).toBe(MUFFA_AGENCIES.length)
  })

  it("has a path and a name in both languages for each region", () => {
    expect(new Set(REGIONS.map((region) => region.code)).size).toBe(10)
    for (const region of REGIONS) {
      expect(region.path).toMatch(/^M[\d. L]+Z/)
      expect(region.name.fr && region.name.en).toBeTruthy()
    }
  })

  it("shows the three programmes", () => {
    expect(IMPACT_PROJECTS.map((project) => project.slug)).toEqual(["muffa", "mc2", "mitfund"])
  })
})
