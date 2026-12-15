import { z } from "zod"
import type { OpportunityKind } from "@/lib/opportunities"
import {
  ENGAGE_LIMITS,
  emailField,
  fieldErrorsOf,
  looksLikeSpam,
  optionalText,
  readString,
  requiredPhoneField,
  requiredText,
  type FieldErrors,
} from "@/lib/schemas/engage"
import {
  readDocuments,
  type Attachment,
  type DocumentKey,
  type DocumentRequest,
} from "@/lib/schemas/files"

/**
 * Application to an opportunity, with the documents it asks for (see
 * lib/opportunities.ts). The files are e-mailed to ADAF and never stored by
 * the site. A call for proposals comes from an organisation; an internship
 * asks where the applicant studies.
 */

export const APPLICATION_TEXT_FIELDS = [
  "name",
  "email",
  "phone",
  "city",
  "organization",
  "school",
  "available_from",
  "message",
] as const
export type ApplicationTextField = (typeof APPLICATION_TEXT_FIELDS)[number]
export type ApplicationField = ApplicationTextField | DocumentKey | "consent"

/** Hidden field naming the opportunity. */
export const OPPORTUNITY_FIELD = "opportunity"

export const APPLICATION_LIMITS = {
  school: { min: 2, max: 160 },
  message: { max: 3000 },
} as const

/** The text fields an offer of this kind shows, in form order. */
export function applicationTextFields(kind: OpportunityKind): ApplicationTextField[] {
  return APPLICATION_TEXT_FIELDS.filter((field) => {
    if (field === "organization") return kind === "call"
    if (field === "school") return kind === "internship"
    if (field === "available_from") return kind !== "call"
    return true
  })
}

/** Every field of the form, in form order, for the error summary. */
export function applicationFields(kind: OpportunityKind, documents: readonly DocumentRequest[]): ApplicationField[] {
  return [...applicationTextFields(kind), ...documents.map(({ doc }) => doc), "consent"]
}

/** A calendar day, YYYY-MM-DD, as <input type="date"> sends it; optional. */
const dayField = z
  .string()
  .trim()
  .refine((value) => value === "" || (/^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))), {
    error: "invalid_date",
  })

/** A field this kind of offer does not show: whatever arrives is dropped. */
const unused = z.string().transform(() => "")

function textSchema(kind: OpportunityKind) {
  return z.object({
    name: requiredText(ENGAGE_LIMITS.name.min, ENGAGE_LIMITS.name.max),
    email: emailField,
    phone: requiredPhoneField,
    city: requiredText(ENGAGE_LIMITS.city.min, ENGAGE_LIMITS.city.max),
    organization:
      kind === "call"
        ? requiredText(ENGAGE_LIMITS.organization.min, ENGAGE_LIMITS.organization.max)
        : unused,
    school:
      kind === "internship"
        ? requiredText(APPLICATION_LIMITS.school.min, APPLICATION_LIMITS.school.max)
        : unused,
    available_from: kind === "call" ? unused : dayField,
    message: optionalText(APPLICATION_LIMITS.message.max),
    consent: z.literal("on", { error: "consent_required" }),
  })
}

export type ApplicationMessage = Record<ApplicationTextField, string> & { attachments: Attachment[] }
export type ApplicationValues = Partial<Record<ApplicationTextField, string>>

export type ParsedApplication =
  | { kind: "valid"; message: ApplicationMessage }
  | { kind: "invalid"; fieldErrors: FieldErrors<ApplicationField>; values: ApplicationValues }
  | { kind: "spam" }

/**
 * Reads, screens and validates an application to an offer of `kind`; each
 * requested document is checked for presence, type and the shared size
 * budget. `label` names a document in the attachment's file name.
 */
export async function parseApplicationForm(
  formData: FormData,
  {
    kind,
    documents,
    label,
    now = Date.now(),
  }: {
    kind: OpportunityKind
    documents: readonly DocumentRequest[]
    label: (doc: DocumentKey) => string
    now?: number
  },
): Promise<ParsedApplication> {
  if (looksLikeSpam(formData, now)) return { kind: "spam" }

  const values = Object.fromEntries(
    applicationTextFields(kind).map((field) => [field, readString(formData, field)]),
  ) as ApplicationValues
  // Every field is read (a missing one is empty); the schema drops those this kind does not show.
  const all = Object.fromEntries(APPLICATION_TEXT_FIELDS.map((field) => [field, readString(formData, field)]))
  const result = textSchema(kind).safeParse({ ...all, consent: readString(formData, "consent") })
  const fieldErrors: FieldErrors<ApplicationField> = result.success
    ? {}
    : fieldErrorsOf<ApplicationField>(result.error.issues)

  // The files are named after the organisation for a call, the applicant otherwise.
  const owner = (kind === "call" ? values.organization : values.name)?.trim() || values.name || ""
  const { attachments, errors } = await readDocuments(formData, documents, { owner, label })
  Object.assign(fieldErrors, errors)

  if (!result.success || Object.keys(errors).length > 0) return { kind: "invalid", fieldErrors, values }
  const { consent: _consent, ...text } = result.data
  void _consent
  return { kind: "valid", message: { ...text, attachments } }
}
