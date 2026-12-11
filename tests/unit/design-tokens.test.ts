import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { describe, expect, it } from "vitest"

/** Reads the hex tokens declared in app/globals.css :root. */
function readTokens(): Record<string, string> {
  const css = readFileSync(fileURLToPath(new URL("../../app/globals.css", import.meta.url)), "utf8")
  const root = css.slice(css.indexOf(":root"), css.indexOf("}", css.indexOf(":root")))
  return Object.fromEntries([...root.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]))
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const tokens = readTokens()

/** [text, background, minimum ratio]: 4.5 for text (WCAG 1.4.3 AA), 3 for UI parts and large text. */
const PAIRS: [string, string, number][] = [
  ["ink", "white", 4.5],
  ["ink", "mist", 4.5],
  ["ink", "paper", 4.5],
  ["muted-ink", "paper", 4.5],
  ["heart-ink", "paper", 4.5],
  ["muted-ink", "white", 4.5],
  ["muted-ink", "mist", 4.5],
  ["heart-ink", "white", 4.5],
  ["heart-ink", "mist", 4.5],
  ["white", "heart-ink", 4.5],
  ["white", "brand", 4.5],
  ["brand-200", "brand", 4.5],
  ["white", "brand-deep", 4.5],
  ["brand-200", "brand-deep", 4.5],
  ["white", "ink", 4.5],
  ["heart", "white", 3],
]

describe("design tokens", () => {
  it("declares every token the pairs use", () => {
    for (const [fg, bg] of PAIRS) {
      expect(tokens[fg], fg).toMatch(/^#/)
      expect(tokens[bg], bg).toMatch(/^#/)
    }
  })

  for (const [fg, bg, min] of PAIRS) {
    it(`${fg} on ${bg} has contrast ≥ ${min}:1`, () => {
      expect(contrast(tokens[fg], tokens[bg])).toBeGreaterThanOrEqual(min)
    })
  }
})
