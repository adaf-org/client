import { z } from "zod"
import {
  CONTACT_ERROR_CODES,
  CONTACT_FIELDS,
  CONTACT_LIMITS,
  CONTACT_SUBJECTS,
  HONEYPOT_FIELD,
  MIN_FILL_TIME_MS,
  STARTED_AT_FIELD,
  type ContactErrorCode,
  type ContactField,
} from "@/lib/schemas/contact-fields"

/**
 * Contact form: one schema shared by the server action and the tests.
 * Errors are codes (not sentences) so the form can show them in the
 * visitor's language: see dictionaries/<locale>.json → contact.errors.
 */

export * from "@/lib/schemas/contact-fields"

const text = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(1, { error: "required" })
    .min(min, { error: "too_short" })
    .max(max, { error: "too_long" })

export const contactSchema = z.object({
  name: text(CONTACT_LIMITS.name.min, CONTACT_LIMITS.name.max),
  email: z
    .string()
    .trim()
    .min(1, { error: "required" })
    .max(CONTACT_LIMITS.email.max, { error: "too_long" })
    .pipe(z.email({ error: "invalid_email" })),
  organization: z.string().trim().max(CONTACT_LIMITS.organization.max, { error: "too_long" }),
  subject: z.enum(CONTACT_SUBJECTS, { error: "invalid_subject" }),
  message: text(CONTACT_LIMITS.message.min, CONTACT_LIMITS.message.max),
})

export type ContactMessage = z.infer<typeof contactSchema>
export type ContactValues = Partial<Record<ContactField, string>>
export type ContactFieldErrors = Partial<Record<ContactField, ContactErrorCode>>

export type ParsedContactForm =
  | { kind: "valid"; message: ContactMessage }
  | { kind: "invalid"; fieldErrors: ContactFieldErrors; values: ContactValues }
  | { kind: "spam" }

function readString(formData: FormData, name: string): string {
  const value = formData.get(name)
  return typeof value === "string" ? value : ""
}

function isErrorCode(code: string): code is ContactErrorCode {
  return (CONTACT_ERROR_CODES as readonly string[]).includes(code)
}

/** Reads, screens and validates a submitted contact form. */
export function parseContactForm(formData: FormData, now: number = Date.now()): ParsedContactForm {
  if (readString(formData, HONEYPOT_FIELD).trim() !== "") return { kind: "spam" }

  // Without JavaScript the field stays empty: such visitors are let through.
  const startedAt = Number(readString(formData, STARTED_AT_FIELD))
  if (startedAt > 0 && now - startedAt < MIN_FILL_TIME_MS) return { kind: "spam" }

  const values = Object.fromEntries(CONTACT_FIELDS.map((field) => [field, readString(formData, field)])) as Record<
    ContactField,
    string
  >

  const result = contactSchema.safeParse(values)
  if (result.success) return { kind: "valid", message: result.data }

  const fieldErrors: ContactFieldErrors = {}
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ContactField
    if (fieldErrors[field]) continue
    fieldErrors[field] = isErrorCode(issue.message) ? issue.message : field === "subject" ? "invalid_subject" : "required"
  }
  return { kind: "invalid", fieldErrors, values }
}
