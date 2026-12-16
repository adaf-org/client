import { expect, test, type Page } from "@playwright/test"

/**
 * Keyboard use (WCAG 2.1.1, 2.4.1, 2.4.7): the parts every page shares, used
 * with the keyboard only. Labels are the French ones (dictionaries/fr.json).
 */

/** The focused element draws a visible outline or ring. */
async function focusIsVisible(page: Page) {
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null
    if (!el || el === document.body) return false
    const style = getComputedStyle(el)
    return (style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0) || style.boxShadow !== "none"
  })
}

test("the first Tab reaches a visible skip link that moves focus to the content", async ({ page }) => {
  await page.goto("/fr")
  await page.keyboard.press("Tab")
  const skip = page.getByRole("link", { name: "Aller au contenu" })
  await expect(skip).toBeFocused()
  await expect(skip).toBeInViewport()
  expect(await focusIsVisible(page), "skip link focus ring").toBe(true)

  await page.keyboard.press("Enter")
  await expect(page.locator("main#main")).toBeFocused()
})

test("a header menu opens with the keyboard and Escape closes it, back on its button", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto("/fr")
  const button = page.getByRole("navigation", { name: "Navigation principale" }).getByRole("button", { name: "Qui sommes-nous" })

  await button.focus()
  expect(await focusIsVisible(page), "menu button focus ring").toBe(true)
  await page.keyboard.press("Enter")
  await expect(button).toHaveAttribute("aria-expanded", "true")

  // Its links follow the button in tab order.
  await page.keyboard.press("Tab")
  const focused = page.locator(":focus")
  await expect(focused).toHaveAttribute("href", /^\/fr\//)
  expect(await focusIsVisible(page), "menu link focus ring").toBe(true)

  await page.keyboard.press("Escape")
  await expect(button).toHaveAttribute("aria-expanded", "false")
  await expect(button).toBeFocused()
})

test("on a phone, the menu opens from the keyboard, keeps focus inside and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto("/fr")
  const open = page.getByRole("button", { name: "Ouvrir le menu" })

  await open.focus()
  await page.keyboard.press("Enter")
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()

  // Focus stays in the menu while it is open.
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press("Tab")
    expect(await dialog.evaluate((d) => d.contains(document.activeElement)), `Tab ${i + 1} left the menu`).toBe(true)
  }

  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(open).toBeFocused()
})
