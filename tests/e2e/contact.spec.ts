import { expect, test } from "@playwright/test"
import { href } from "../../lib/routes"
import { MIN_FILL_TIME_MS, STARTED_AT_FIELD } from "../../lib/schemas/contact-fields"

/**
 * The form only exists when a delivery channel is configured
 * (CONTACT_FORM_DELIVERY, see lib/contact-delivery.ts); otherwise the page
 * must still give ADAF's direct contacts.
 */

test("the contact page always gives a phone number and an e-mail address", async ({ page }) => {
  await page.goto(href("fr", "contact"))
  await expect(page.locator('main a[href^="tel:"]').first()).toBeVisible()
  await expect(page.locator('main a[href^="mailto:"]').first()).toBeVisible()
})

test("an incomplete message lists its errors and links them to the fields", async ({ page }) => {
  await page.goto(href("fr", "contact"))
  const submit = page.getByRole("button", { name: "Envoyer le message" })
  test.skip((await submit.count()) === 0, "contact form disabled (no CONTACT_FORM_DELIVERY)")

  // Answer like a person: a form sent faster than MIN_FILL_TIME_MS after it
  // appears is taken for a bot and silently "sent", with no error shown.
  await expect(page.locator(`input[name="${STARTED_AT_FIELD}"]`)).not.toHaveValue("")
  await page.waitForTimeout(MIN_FILL_TIME_MS + 500)
  await submit.click()
  const summary = page.locator("form [role=alert]")
  await expect(summary).toBeFocused()
  await expect(summary.getByRole("link")).toHaveCount(4)
  await expect(page.locator("#field-email")).toHaveAttribute("aria-invalid", "true")
})
