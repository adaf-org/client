import { describe, expect, it } from "vitest"
import { DATA_SAVER_SCRIPT, DATA_SAVER_STORAGE_KEY, shouldSaveData } from "@/lib/data-saver"

describe("shouldSaveData", () => {
  it("turns on when the browser asks to save data or the connection is 2G", () => {
    expect(shouldSaveData({ saveData: true })).toBe(true)
    expect(shouldSaveData({ effectiveType: "2g" })).toBe(true)
    expect(shouldSaveData({ effectiveType: "slow-2g" })).toBe(true)
  })

  it("stays off otherwise", () => {
    expect(shouldSaveData({ effectiveType: "3g" })).toBe(false)
    expect(shouldSaveData(undefined)).toBe(false)
  })
})

describe("DATA_SAVER_SCRIPT", () => {
  // The inline <head> script repeats shouldSaveData; run it against the same cases.
  function run(connection: object | undefined, stored: string | null = null) {
    let set = false
    const storage = new Map(stored ? [[DATA_SAVER_STORAGE_KEY, stored]] : [])
    const globals = {
      localStorage: { removeItem: (key: string) => storage.delete(key) },
      navigator: { connection },
      document: { documentElement: { setAttribute: () => (set = true) } },
    }
    new Function("localStorage", "navigator", "document", DATA_SAVER_SCRIPT)(
      globals.localStorage,
      globals.navigator,
      globals.document,
    )
    return { set, storage }
  }

  it.each([[{ saveData: true }], [{ effectiveType: "slow-2g" }], [{ effectiveType: "3g" }], [undefined]] as const)(
    "matches shouldSaveData for connection=%o",
    (connection) => {
      expect(run(connection).set).toBe(shouldSaveData(connection))
    },
  )

  it("ignores and clears the choice the old footer switch stored", () => {
    const on = run({ effectiveType: "4g" }, "on")
    expect(on.set).toBe(false)
    expect(on.storage.size).toBe(0)
    expect(run({ saveData: true }, "off").set).toBe(true)
  })

  it("never throws, even when storage is blocked", () => {
    const blocked = {
      removeItem: () => {
        throw new Error("SecurityError")
      },
    }
    expect(() => new Function("localStorage", DATA_SAVER_SCRIPT)(blocked)).not.toThrow()
  })
})
