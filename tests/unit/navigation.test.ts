import { describe, expect, it } from "vitest"
import { HEADER_MENU, PRIMARY_NAV } from "@/lib/navigation"

describe("header menu", () => {
  it("lists every main page exactly once, in PRIMARY_NAV order", () => {
    const keys = HEADER_MENU.flatMap((entry) => ("key" in entry ? [entry.key] : entry.keys))
    expect(keys).toEqual([...PRIMARY_NAV])
  })

  it("keeps dropdowns worth opening and the bar short", () => {
    for (const entry of HEADER_MENU) {
      if ("group" in entry) expect(entry.keys.length).toBeGreaterThanOrEqual(2)
    }
    expect(HEADER_MENU.length).toBeLessThanOrEqual(6)
  })
})
