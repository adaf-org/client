import "server-only"
import nodemailer from "nodemailer"

/**
 * Sends the site's form messages (contact, S'engager, job applications) to
 * ADAF's mailbox.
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
 * - CONTACT_FORM_TO: where messages land, default SMTP_USER.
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

const logMailer: Mailer = {
  async send(mail) {
    console.info("[mailer] message received (log delivery, not sent anywhere)", {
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
        to: process.env.CONTACT_FORM_TO ?? user,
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
