"use server"

import { getContactDelivery } from "@/lib/contact-delivery"
import { toLocale } from "@/lib/i18n"
import { LOCALE_FIELD, parseContactForm, type ContactFieldErrors, type ContactValues } from "@/lib/schemas/contact"

export type ContactFormState =
  | { status: "idle" }
  | { status: "invalid"; fieldErrors: ContactFieldErrors; values: ContactValues }
  | { status: "failed"; values: ContactValues }
  | { status: "sent" }

/**
 * Contact form action. Public by design (anyone may write to ADAF): no
 * authentication, but every field is validated here, whatever the browser did.
 * The page language comes from a hidden field; it is re-checked because it comes from the client.
 * (Not a bound argument: a bound action breaks React's no-JavaScript postback render.)
 */
export async function sendContactMessage(_previous: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const locale = formData.get(LOCALE_FIELD)
  const parsed = parseContactForm(formData)

  // Look like a success so bots learn nothing.
  if (parsed.kind === "spam") return { status: "sent" }
  if (parsed.kind === "invalid") return { status: "invalid", fieldErrors: parsed.fieldErrors, values: parsed.values }

  const delivery = getContactDelivery()
  if (!delivery) return { status: "failed", values: parsed.message }

  try {
    await delivery.send({ ...parsed.message, locale: toLocale(typeof locale === "string" ? locale : undefined) })
    return { status: "sent" }
  } catch (error) {
    console.error("[contact] delivery failed", error)
    return { status: "failed", values: parsed.message }
  }
}
