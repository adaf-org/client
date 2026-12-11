import "server-only"
import nodemailer from "nodemailer"
import fr from "@/dictionaries/fr.json"
import type { Locale } from "@/lib/i18n"
import type { ContactMessage } from "@/lib/schemas/contact"

/**
 * Where contact form messages go.
 *
 * CONTACT_FORM_DELIVERY picks the channel:
 * - unset: no channel, so the Contact page shows ADAF's phones and e-mails
 *   but no form (a form that cannot deliver must not be published);
 * - "email": sends each message to ADAF's mailbox through its own mail
 *   server (Hostinger Mail for adaf-cm.com), the visitor as Reply-To;
 * - "log": prints messages in the server log, for local work and previews only.
 *
 * The "email" channel reads, all server-side only:
 * - SMTP_USER, SMTP_PASS: the sending mailbox and its password (required);
 * - SMTP_HOST, SMTP_PORT: default smtp.hostinger.com, 465 (SSL);
 * - CONTACT_FORM_TO: where messages land, default SMTP_USER.
 * Without SMTP_USER and SMTP_PASS the channel is off and the form hidden.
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

/** One line, for e-mail headers: no line breaks can sneak in. */
const oneLine = (text: string) => text.replace(/[\r\n]+/g, " ").trim()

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

function emailDelivery(): ContactDelivery | null {
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  if (!user || !pass) {
    console.warn("[contact] CONTACT_FORM_DELIVERY=email but SMTP_USER or SMTP_PASS is missing: form hidden")
    return null
  }
  const port = Number(process.env.SMTP_PORT ?? 465)
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.hostinger.com",
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  })

  return {
    async send(message) {
      const { subject, text } = contactEmail(message)
      await transport.sendMail({
        from: { name: "Site ADAF", address: user },
        to: process.env.CONTACT_FORM_TO ?? user,
        replyTo: { name: oneLine(message.name), address: message.email },
        subject,
        text,
      })
    },
  }
}

export function getContactDelivery(): ContactDelivery | null {
  switch (process.env.CONTACT_FORM_DELIVERY) {
    case "email":
      return emailDelivery()
    case "log":
      return logDelivery
    default:
      return null
  }
}

export function isContactFormEnabled(): boolean {
  return getContactDelivery() !== null
}
