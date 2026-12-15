"use server"

import { applicationEmail, documentLabel, engageEmail } from "@/lib/engage-mail"
import { toLocale } from "@/lib/i18n"
import { getMailer } from "@/lib/mailer"
import { documentsFor, isOpen, opportunityBySlug } from "@/lib/opportunities"
import {
  OPPORTUNITY_FIELD,
  parseApplicationForm,
  type ApplicationField,
  type ApplicationValues,
} from "@/lib/schemas/application"
import { LOCALE_FIELD } from "@/lib/schemas/contact"
import {
  ENGAGE_DOCUMENTS,
  parseEngageForm,
  type EngageField,
  type EngageValues,
  type FieldErrors,
} from "@/lib/schemas/engage"
import { readDocuments } from "@/lib/schemas/files"

/**
 * Actions of the S'engager page. Public by design: no authentication, but
 * every field and file is validated here whatever the browser did. The page
 * language and the opportunity come from hidden fields and are re-checked;
 * the documents asked for come from the opportunity, never from the form.
 * (Not bound arguments: a bound action breaks React's no-JavaScript postback render.)
 */

export type EngageFormState =
  | { status: "idle" }
  | { status: "invalid"; fieldErrors: FieldErrors<EngageField>; values: EngageValues }
  | { status: "failed"; values: EngageValues }
  | { status: "sent" }

export type ApplicationFormState =
  | { status: "idle" }
  | { status: "invalid"; fieldErrors: FieldErrors<ApplicationField>; values: ApplicationValues }
  | { status: "failed"; values: ApplicationValues }
  | { status: "closed" }
  | { status: "sent" }

function localeOf(formData: FormData) {
  const value = formData.get(LOCALE_FIELD)
  return toLocale(typeof value === "string" ? value : undefined)
}

export async function sendEngageForm(_previous: EngageFormState, formData: FormData): Promise<EngageFormState> {
  const parsed = parseEngageForm(formData)
  // Look like a success so bots learn nothing.
  if (parsed.kind === "spam") return { status: "sent" }
  if (parsed.kind === "invalid") return { status: "invalid", fieldErrors: parsed.fieldErrors, values: parsed.values }

  const message = parsed.message
  const owner = message.kind === "partnership" ? message.organization : message.name
  const { attachments, errors } = await readDocuments(formData, ENGAGE_DOCUMENTS[message.kind], {
    owner,
    label: documentLabel,
  })
  const values = Object.fromEntries(
    Object.entries(message).map(([key, value]) => [key, Array.isArray(value) ? value.join(",") : String(value)]),
  ) as EngageValues
  if (Object.keys(errors).length > 0) return { status: "invalid", fieldErrors: errors, values }

  const mailer = getMailer()
  if (!mailer) return { status: "failed", values }
  try {
    await mailer.send(engageEmail({ ...message, attachments, locale: localeOf(formData) }))
    return { status: "sent" }
  } catch (error) {
    console.error("[engage] delivery failed", error)
    return { status: "failed", values }
  }
}

export async function sendApplication(
  _previous: ApplicationFormState,
  formData: FormData,
): Promise<ApplicationFormState> {
  const slug = formData.get(OPPORTUNITY_FIELD)
  const opportunity = typeof slug === "string" ? opportunityBySlug(slug) : undefined
  if (!opportunity || !opportunity.applyOnline || !isOpen(opportunity)) return { status: "closed" }

  const parsed = await parseApplicationForm(formData, {
    kind: opportunity.kind,
    documents: documentsFor(opportunity),
    label: documentLabel,
  })
  if (parsed.kind === "spam") return { status: "sent" }
  if (parsed.kind === "invalid") return { status: "invalid", fieldErrors: parsed.fieldErrors, values: parsed.values }

  const { attachments: _attachments, ...values } = parsed.message
  void _attachments
  const mailer = getMailer()
  if (!mailer) return { status: "failed", values }
  try {
    await mailer.send(applicationEmail({ ...parsed.message, locale: localeOf(formData) }, opportunity))
    return { status: "sent" }
  } catch (error) {
    console.error("[apply] delivery failed", error)
    return { status: "failed", values }
  }
}
