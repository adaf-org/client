import { expect, test } from "@playwright/test"
import { isDonateOpen } from "../../lib/donate-content"
import { locales } from "../../lib/i18n"
import { isLegalDraft, LEGAL_KEYS, type LegalKey } from "../../lib/legal-content"
import { href, ROUTES, type RouteKey } from "../../lib/routes"

// Faire un don is a 404 in production until ADAF's payment details are in.
const pages = (Object.keys(ROUTES) as RouteKey[]).filter((key) => key !== "donate" || isDonateOpen())

/** Legal drafts show their open points on purpose ("[date de mise en ligne]"). */
const isDraft = (key: RouteKey) => (LEGAL_KEYS as readonly string[]).includes(key) && isLegalDraft(key as LegalKey)

/** Text that must never reach a published page. */
const PLACEHOLDERS = [/lorem ipsum/i, /\bTODO\b/, /\bundefined\b/, /\bNaN\b/, /\[object Object\]/, /\[[^\]]*(compléter|to be completed)[^\]]*\]/i]

for (const locale of locales) {
  for (const key of pages) {
    const path = href(locale, key)

    // WCAG 1.4.10 Reflow: content fits a 320 px wide screen without scrolling sideways.
    test(`${path} fits a 320 px screen`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 })
      await page.goto(path)
      const overflow = await page.evaluate(() => {
        const width = document.documentElement.clientWidth
        const wide = [...document.querySelectorAll<HTMLElement>("body *")]
          .filter((el) => {
            const box = el.getBoundingClientRect()
            return box.width > 0 && box.right > width + 1 && getComputedStyle(el).position !== "fixed"
          })
          .filter((el) => !el.closest("[data-scroll-x], .overflow-x-auto, .overflow-x-scroll, .overflow-hidden"))
          .slice(0, 5)
          .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 3).join(".")}`)
        return { scrollWidth: document.documentElement.scrollWidth, width, wide }
      })
      expect(overflow.scrollWidth, `wider than the screen: ${overflow.wide.join(", ")}`).toBeLessThanOrEqual(
        overflow.width,
      )
    })

    if (isDraft(key)) continue

    test(`${path} shows no placeholder text or empty link`, async ({ page }) => {
      await page.goto(path)
      const text = await page.locator("body").innerText()
      for (const pattern of PLACEHOLDERS) expect(text, `${pattern} on ${path}`).not.toMatch(pattern)
      // Leaflet's zoom controls are <a href="#" role="button"> with a label: buttons, not dead links.
      await expect(page.locator('a:is([href="#"], [href=""]):not([role="button"])'), "links going nowhere").toHaveCount(0)
    })
  }
}
