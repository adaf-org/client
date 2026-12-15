import "server-only"
import nodemailer from "nodemailer"
import { getGlobalPageData } from "@/actions/api"
import { defaultLocale } from "@/lib/i18n"
import { splitContacts } from "@/lib/utils"

/**
 * Sends the site's form messages (contact, S'engager, job applications) to
 * ADAF's mailbox: the contact e-mail the site displays (CMS footer field
 * contact_email, first address when it lists several), so what visitors see
 * is where their messages land.
 *
 * CONTACT_FORM_DELIVERY picks the channel for every form:
 * - unset: no channel; forms that cannot deliver are not shown;
 * - "email": sends through ADAF's own mail server (Hostinger Mail for
 *   adaf-cm.com), with the visitor as Reply-To;
 * - "log": prints a summary in the server log, for local work and previews only.
 *
 * The "email" channel reads, all server-side only:
 * - SMTP_USER, SMTP_PASS: the sending mailbox and its password (required);
 * - SMTP_HOST, SMTP_PORT: default smtp.hostinger.com, 465 (SSL);
 * - CONTACT_FORM_TO: where messages land only when the CMS gives no usable
 *   contact e-mail; last fallback SMTP_USER.
 * Without SMTP_USER and SMTP_PASS the channel is off.
 */

export interface MailAttachment {
  filename: string
  content: Buffer
  contentType: string
}

export interface OutgoingMail {
  subject: string
  text: string
  replyTo: { name: string; address: string }
  attachments?: MailAttachment[]
}

export interface Mailer {
  send(mail: OutgoingMail): Promise<void>
}

/** One line, for e-mail headers: no line breaks can sneak in. */
export const oneLine = (text: string) => text.replace(/[\r\n]+/g, " ").trim()

const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/

/** The contact e-mail the site displays, or undefined when the CMS has none usable. */
export async function displayedContactEmail(): Promise<string | undefined> {
  try {
    const { footer } = await getGlobalPageData(defaultLocale)
    return splitContacts(footer?.contact_email).find((value) => EMAIL.test(value))
  } catch (error) {
    console.warn("[mailer] contact e-mail not read from the CMS, using the fallback", error)
    return undefined
  }
}

/** Where every form message goes: the displayed contact e-mail, else CONTACT_FORM_TO, else the sending mailbox. */
export async function formRecipient(): Promise<string | undefined> {
  return (await displayedContactEmail()) ?? (process.env.CONTACT_FORM_TO || process.env.SMTP_USER || undefined)
}

const logMailer: Mailer = {
  async send(mail) {
    console.info("[mailer] message received (log delivery, not sent anywhere)", {
      to: await formRecipient(),
      subject: mail.subject,
      length: mail.text.length,
      attachments: mail.attachments?.map((file) => `${file.filename} (${file.content.length} bytes)`) ?? [],
    })
  },
}

function smtpMailer(): Mailer | null {
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  if (!user || !pass) {
    console.warn("[mailer] CONTACT_FORM_DELIVERY=email but SMTP_USER or SMTP_PASS is missing: forms hidden")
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
    socketTimeout: 30_000,
  })

  return {
    async send(mail) {
      await transport.sendMail({
        from: { name: "Site ADAF", address: user },
        to: (await formRecipient()) ?? user,
        replyTo: { name: oneLine(mail.replyTo.name), address: mail.replyTo.address },
        subject: oneLine(mail.subject),
        text: mail.text,
        attachments: mail.attachments,
      })
    },
  }
}

export function getMailer(): Mailer | null {
  switch (process.env.CONTACT_FORM_DELIVERY) {
    case "email":
      return smtpMailer()
    case "log":
      return logMailer
    default:
      return null
  }
}

export function isMailerEnabled(): boolean {
  return getMailer() !== null
}
