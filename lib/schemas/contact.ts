import { z } from "zod"

/**
 * Contact form: one schema shared by the server action and the tests.
 * Errors are codes (not sentences) so the form can show them in the
 * visitor's language: see dictionaries/<locale>.json → contact.errors.
 */

export const CONTACT_SUBJECTS = ["general", "partnership", "volunteering", "press", "other"] as const
export type ContactSubject = (typeof CONTACT_SUBJECTS)[number]

export const CONTACT_FIELDS = ["name", "email", "organization", "subject", "message"] as const
export type ContactField = (typeof CONTACT_FIELDS)[number]

export const CONTACT_ERROR_CODES = ["required", "too_short", "too_long", "invalid_email", "invalid_subject"] as const
export type ContactErrorCode = (typeof CONTACT_ERROR_CODES)[number]

export const CONTACT_LIMITS = {
  name: { min: 2, max: 120 },
  email: { max: 200 },
  organization: { max: 160 },
  message: { min: 20, max: 5000 },
} as const

/** Hidden field that people never fill in; bots that fill every input do. */
export const HONEYPOT_FIELD = "website"
/** Hidden field carrying the page language. */
export const LOCALE_FIELD = "locale"
/** Hidden field set by the browser when the form appears (milliseconds since 1970). */
export const STARTED_AT_FIELD = "started_at"
/** No person reads the form and writes a message faster than this. */
export const MIN_FILL_TIME_MS = 3000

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
