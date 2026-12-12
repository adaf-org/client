import "server-only"
import fr from "@/dictionaries/fr.json"
import type { Locale } from "@/lib/i18n"
import { getMailer, isMailerEnabled, oneLine } from "@/lib/mailer"
import type { ContactMessage } from "@/lib/schemas/contact"

/**
 * Where contact form messages go: ADAF's mailbox, through the shared mailer
 * (lib/mailer.ts explains CONTACT_FORM_DELIVERY and the SMTP settings).
 */

export interface ContactDelivery {
  send(message: ContactMessage & { locale: Locale }): Promise<void>
}

/** The e-mail ADAF receives, in French (ADAF's working language). */
export function contactEmail(message: ContactMessage & { locale: Locale }) {
  const subject = fr.contact.subjects[message.subject]
  const lines = [
    `Nouveau message reçu par le formulaire de contact du site (page en ${message.locale === "fr" ? "français" : "anglais"}).`,
    "",
    `Nom : ${message.name}`,
    `E-mail : ${message.email}`,
    ...(message.organization ? [`Organisation : ${message.organization}`] : []),
    `Objet : ${subject}`,
    "",
    "Message :",
    message.message,
    "",
    "—",
    `Répondez directement à cet e-mail pour écrire à ${oneLine(message.name)}.`,
  ]
  return {
    subject: oneLine(`[Site ADAF] ${subject} – ${message.name}`),
    text: lines.join("\n"),
  }
}

export function getContactDelivery(): ContactDelivery | null {
  const mailer = getMailer()
  if (!mailer) return null
  return {
    async send(message) {
      const { subject, text } = contactEmail(message)
      await mailer.send({ subject, text, replyTo: { name: message.name, address: message.email } })
    },
  }
}

export function isContactFormEnabled(): boolean {
  return isMailerEnabled()
}
