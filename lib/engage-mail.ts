import fr from "@/dictionaries/fr.json"
import type { Locale } from "@/lib/i18n"
import { oneLine, type OutgoingMail } from "@/lib/mailer"
import { formatDay, type Opportunity } from "@/lib/opportunities"
import type { ApplicationMessage } from "@/lib/schemas/application"
import type { EngageMessage } from "@/lib/schemas/engage"
import type { Attachment, DocumentKey } from "@/lib/schemas/files"

/**
 * The e-mails ADAF receives from the S'engager page, in French (ADAF's
 * working language), with the labels the French form shows.
 */

const labels = fr.engage
const pageLanguage = (locale: Locale) => (locale === "fr" ? "français" : "anglais")
const KIND_LABEL = { partnership: "Proposition de partenariat", volunteering: "Offre de bénévolat" } as const

/** "Label : value", left out when the value is empty. */
const line = (label: string, value: string | undefined) => (value ? [`${label} : ${value}`] : [])
const list = (values: readonly string[], names: Record<string, string>) => values.map((value) => names[value]).join(", ")

/** The French name of a document, for its attachment's file name. */
export const documentLabel = (doc: DocumentKey) => labels.documents[doc].label

function attachmentLines(attachments: readonly Attachment[]): string[] {
  if (attachments.length === 0) return []
  return ["", attachments.length === 1 ? "Pièce jointe :" : "Pièces jointes :", ...attachments.map((file) => `- ${file.filename}`)]
}

const mailAttachments = (attachments: readonly Attachment[]) =>
  attachments.map(({ filename, content, contentType }) => ({ filename, content, contentType }))

export function engageEmail(message: EngageMessage & { locale: Locale; attachments: Attachment[] }): OutgoingMail {
  const label = KIND_LABEL[message.kind]
  const details =
    message.kind === "partnership"
      ? [
          `Organisation : ${message.organization} (${labels.options.org_type[message.org_type]})`,
          ...line("Fonction", message.role),
          ...line("Site web", message.org_website),
          ...line("Contribution envisagée", list(message.contribution, labels.options.contribution)),
        ]
      : [
          `Domaines : ${list(message.skills, labels.options.skills)}`,
          `Disponibilité : ${labels.options.availability[message.availability]}`,
          `Lieu : ${labels.options.mode[message.mode]}`,
        ]

  const lines = [
    `${label} reçue par le formulaire « S'engager » du site (page en ${pageLanguage(message.locale)}).`,
    "",
    `Nom : ${message.name}`,
    `E-mail : ${message.email}`,
    ...line("Téléphone", message.phone),
    `Ville et pays : ${message.city}`,
    "",
    ...details,
    "",
    "Message :",
    message.message,
    ...attachmentLines(message.attachments),
    "",
    "—",
    `Répondez directement à cet e-mail pour écrire à ${oneLine(message.name)}.`,
  ]
  const from = message.kind === "partnership" ? `${message.organization} (${message.name})` : message.name
  return {
    subject: oneLine(`[Site ADAF] ${label} – ${from}`),
    text: lines.join("\n"),
    replyTo: { name: message.name, address: message.email },
    ...(message.attachments.length > 0 && { attachments: mailAttachments(message.attachments) }),
  }
}

export function applicationEmail(
  message: ApplicationMessage & { locale: Locale },
  opportunity: Pick<Opportunity, "slug" | "title" | "deadline" | "kind">,
): OutgoingMail {
  const title = opportunity.title.fr
  const lines = [
    `Candidature reçue par le site (page en ${pageLanguage(message.locale)}).`,
    "",
    `Offre : ${title} (${labels.offer_kinds[opportunity.kind]}, réf. ${opportunity.slug}, date limite ${formatDay(opportunity.deadline, "fr")})`,
    "",
    ...line("Organisation", message.organization),
    `Nom : ${message.name}`,
    `E-mail : ${message.email}`,
    `Téléphone : ${message.phone}`,
    `Ville et pays : ${message.city}`,
    ...line("Établissement et filière", message.school),
    ...line("Disponible à partir du", message.available_from && formatDay(message.available_from, "fr")),
    ...(message.message ? ["", "Message :", message.message] : []),
    ...attachmentLines(message.attachments),
    "",
    "—",
    "Le site ne conserve ni la candidature ni les fichiers : cet e-mail en est la seule copie.",
    `Répondez directement à cet e-mail pour écrire à ${oneLine(message.name)}.`,
  ]
  const from = message.organization ? `${message.organization} (${message.name})` : message.name
  return {
    subject: oneLine(`[Site ADAF] Candidature – ${title} – ${from}`),
    text: lines.join("\n"),
    replyTo: { name: message.name, address: message.email },
    attachments: mailAttachments(message.attachments),
  }
}
