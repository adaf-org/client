import { expect, test } from "@playwright/test"
import { isDonateOpen } from "../../lib/donate-content"
import { locales } from "../../lib/i18n"
import { href, routeRedirects, ROUTES, type RouteKey } from "../../lib/routes"

// Faire un don is a 404 in production until ADAF's payment details are in (see the test below).
const pages = (Object.keys(ROUTES) as RouteKey[]).filter((key) => key !== "donate" || isDonateOpen())

for (const locale of locales) {
  for (const key of pages) {
    const path = href(locale, key)

    test(`${path} renders with correct language and SEO tags`, async ({ page }) => {
      const response = await page.goto(path)
      expect(response?.status(), "HTTP status").toBe(200)

      await expect(page.locator("html")).toHaveAttribute("lang", locale)
      await expect(page.locator("h1").first()).toBeVisible()

      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href")
      expect(new URL(canonical ?? "", "http://x").pathname).toBe(path)

      for (const lang of [...locales, "x-default"]) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveCount(1)
      }

      for (const json of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        expect(() => JSON.parse(json), "valid JSON-LD").not.toThrow()
      }
    })
  }
}

test("old URLs redirect permanently to the localized ones", async ({ request }) => {
  for (const { source, destination } of routeRedirects().filter((r) => !r.source.includes(":path"))) {
    const response = await request.get(source, { maxRedirects: 0 })
    expect([301, 308], source).toContain(response.status())
    expect(new URL(response.headers()["location"] ?? "", "http://x").pathname, source).toBe(destination)
  }
})

test("Faire un don stays hidden until ADAF's payment details are in", async ({ page }) => {
  test.skip(isDonateOpen(), "the page is public")
  for (const locale of locales) {
    const response = await page.goto(href(locale, "donate"))
    // The dev server shows a preview with made-up details, kept out of search engines;
    // a production build answers 404.
    if (response?.status() === 200) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/)
      continue
    }
    expect(response?.status()).toBe(404)
    await page.goto(href(locale, "home"))
    await expect(page.locator(`a[href="${href(locale, "donate")}"]`)).toHaveCount(0)
  }
})

test("an unknown article returns a localized 404 page", async ({ page }) => {
  const response = await page.goto(href("fr", "news", "cet-article-n-existe-pas"))
  expect(response?.status()).toBe(404)
  await expect(page.getByRole("heading", { name: "Page introuvable" })).toBeVisible()

  const responseEn = await page.goto(href("en", "news", "this-article-does-not-exist"))
  expect(responseEn?.status()).toBe(404)
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible()
})
