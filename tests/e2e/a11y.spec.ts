import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { locales } from "../../lib/i18n"
import { href, ROUTES, type RouteKey } from "../../lib/routes"

/** WCAG 2.2 AA, the level the specification requires. */
const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]

for (const locale of locales) {
  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    const path = href(locale, key)

    test(`${path} has no serious or critical accessibility violations`, async ({ page }) => {
      await page.goto(path)
      const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()

      const blocking = violations.filter((v) => v.impact === "serious" || v.impact === "critical")
      const summary = blocking.map((v) => `${v.impact} ${v.id}: ${v.help} (${v.nodes.length} element(s))`)
      expect(summary, `axe violations on ${path}`).toEqual([])
    })
  }
}
