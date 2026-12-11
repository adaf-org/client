import "server-only"
import type { Locale } from "@/lib/i18n"
import type { ContactMessage } from "@/lib/schemas/contact"

/**
 * Where contact form messages go.
 *
 * CONTACT_FORM_DELIVERY picks the channel:
 * - unset: no channel, so the Contact page shows ADAF's phones and e-mails
 *   but no form (a form that cannot deliver must not be published);
 * - "log": prints messages in the server log, for local work and previews only.
 *
 * The e-mail channel to ADAF's inbox is added here once the provider and the
 * receiving address are chosen.
 */

export interface ContactDelivery {
  send(message: ContactMessage & { locale: Locale }): Promise<void>
}

const logDelivery: ContactDelivery = {
  async send(message) {
    console.info("[contact] message received (log delivery, not sent anywhere)", {
      subject: message.subject,
      locale: message.locale,
      length: message.message.length,
    })
  },
}

export function getContactDelivery(): ContactDelivery | null {
  switch (process.env.CONTACT_FORM_DELIVERY) {
    case "log":
      return logDelivery
    default:
      return null
  }
}

export function isContactFormEnabled(): boolean {
  return getContactDelivery() !== null
}
