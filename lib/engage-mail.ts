import type { Locale } from "@/lib/i18n"
import { oneLine, type OutgoingMail } from "@/lib/mailer"
import type { Opportunity } from "@/lib/opportunities"
import type { ApplicationMessage } from "@/lib/schemas/application"
import type { EngageMessage } from "@/lib/schemas/engage"

/** The e-mails ADAF receives from the S'engager page, in French (ADAF's working language). */

const pageLanguage = (locale: Locale) => (locale === "fr" ? "français" : "anglais")
const KIND_LABEL = { partnership: "Proposition de partenariat", volunteering: "Offre de bénévolat" } as const

export function engageEmail(message: EngageMessage & { locale: Locale }): OutgoingMail {
  const label = KIND_LABEL[message.kind]
  const lines = [
    `${label} reçue par le formulaire « S'engager » du site (page en ${pageLanguage(message.locale)}).`,
    "",
    `Nom : ${message.name}`,
    `E-mail : ${message.email}`,
    ...(message.phone ? [`Téléphone : ${message.phone}`] : []),
    ...(message.organization ? [`Organisation : ${message.organization}`] : []),
    "",
    "Message :",
    message.message,
    "",
    "—",
    `Répondez directement à cet e-mail pour écrire à ${oneLine(message.name)}.`,
  ]
  return {
    subject: oneLine(`[Site ADAF] ${label} – ${message.name}`),
    text: lines.join("\n"),
    replyTo: { name: message.name, address: message.email },
  }
}

export function applicationEmail(
  message: ApplicationMessage & { locale: Locale },
  opportunity: Pick<Opportunity, "slug" | "title" | "deadline">,
): OutgoingMail {
  const title = opportunity.title.fr
  const lines = [
    `Candidature reçue par le site (page en ${pageLanguage(message.locale)}).`,
    "",
    `Offre : ${title} (réf. ${opportunity.slug}, date limite ${opportunity.deadline})`,
    `Nom : ${message.name}`,
    `E-mail : ${message.email}`,
    ...(message.phone ? [`Téléphone : ${message.phone}`] : []),
    "",
    "Lettre de motivation :",
    message.message,
    "",
    `CV en pièce jointe : ${message.cv.filename}`,
    "",
    "—",
    "Le site ne conserve ni la candidature ni le CV : cet e-mail en est la seule copie.",
    `Répondez directement à cet e-mail pour écrire à ${oneLine(message.name)}.`,
  ]
  return {
    subject: oneLine(`[Site ADAF] Candidature – ${title} – ${message.name}`),
    text: lines.join("\n"),
    replyTo: { name: message.name, address: message.email },
    attachments: [{ filename: message.cv.filename, content: message.cv.content, contentType: message.cv.contentType }],
  }
}
