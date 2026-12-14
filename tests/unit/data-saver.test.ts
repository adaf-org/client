import { describe, expect, it } from "vitest"
import { DATA_SAVER_SCRIPT, shouldSaveData } from "@/lib/data-saver"

describe("shouldSaveData", () => {
  it("follows the visitor's stored choice first", () => {
    expect(shouldSaveData("on", { effectiveType: "4g" })).toBe(true)
    expect(shouldSaveData("off", { saveData: true, effectiveType: "2g" })).toBe(false)
  })

  it("turns on when the browser asks to save data or the connection is 2G", () => {
    expect(shouldSaveData(null, { saveData: true })).toBe(true)
    expect(shouldSaveData(null, { effectiveType: "2g" })).toBe(true)
    expect(shouldSaveData(null, { effectiveType: "slow-2g" })).toBe(true)
  })

  it("stays off otherwise", () => {
    expect(shouldSaveData(null, { effectiveType: "3g" })).toBe(false)
    expect(shouldSaveData(null, undefined)).toBe(false)
  })
})

describe("DATA_SAVER_SCRIPT", () => {
  // The inline <head> script repeats shouldSaveData; run it against the same cases.
  function run(stored: string | null, connection: object | undefined): boolean {
    let set = false
    const globals = {
      localStorage: { getItem: () => stored },
      navigator: { connection },
      document: { documentElement: { setAttribute: () => (set = true) } },
    }
    new Function("localStorage", "navigator", "document", DATA_SAVER_SCRIPT)(
      globals.localStorage,
      globals.navigator,
      globals.document,
    )
    return set
  }

  it.each([
    ["on", { effectiveType: "4g" }],
    ["off", { saveData: true }],
    [null, { saveData: true }],
    [null, { effectiveType: "slow-2g" }],
    [null, { effectiveType: "3g" }],
    [null, undefined],
  ] as const)("matches shouldSaveData for stored=%s, connection=%o", (stored, connection) => {
    expect(run(stored, connection)).toBe(shouldSaveData(stored, connection))
  })

  it("never throws, even when storage is blocked", () => {
    const blocked = {
      getItem: () => {
        throw new Error("SecurityError")
      },
    }
    expect(() => new Function("localStorage", DATA_SAVER_SCRIPT)(blocked)).not.toThrow()
  })
})
