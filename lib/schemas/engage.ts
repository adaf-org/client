import { z } from "zod"
import { HONEYPOT_FIELD, MIN_FILL_TIME_MS, STARTED_AT_FIELD } from "@/lib/schemas/contact"

/**
 * "S'engager" form: a partnership proposal or a volunteering offer. Errors are
 * codes, shown in the visitor's language (dictionaries → getInvolved.errors,
 * then contact.errors).
 */

export const ENGAGE_KINDS = ["partnership", "volunteering"] as const
export type EngageKind = (typeof ENGAGE_KINDS)[number]

export const ENGAGE_FIELDS = ["kind", "name", "email", "phone", "organization", "message"] as const
export type EngageField = (typeof ENGAGE_FIELDS)[number]

export const FORM_ERROR_CODES = [
  "required",
  "too_short",
  "too_long",
  "invalid_email",
  "invalid_phone",
  "invalid_choice",
  "consent_required",
  "file_required",
  "file_too_large",
  "file_type",
] as const
export type FormErrorCode = (typeof FORM_ERROR_CODES)[number]

export const ENGAGE_LIMITS = {
  name: { min: 2, max: 120 },
  email: { max: 200 },
  phone: { max: 30 },
  organization: { max: 160 },
  message: { min: 20, max: 5000 },
} as const

export const requiredText = (min: number, max: number) =>
  z.string().trim().min(1, { error: "required" }).min(min, { error: "too_short" }).max(max, { error: "too_long" })

export const emailField = z
  .string()
  .trim()
  .min(1, { error: "required" })
  .max(ENGAGE_LIMITS.email.max, { error: "too_long" })
  .pipe(z.email({ error: "invalid_email" }))

/** Optional; digits, spaces, dots, dashes, brackets and a leading +. */
export const phoneField = z
  .string()
  .trim()
  .max(ENGAGE_LIMITS.phone.max, { error: "too_long" })
  .refine((value) => value === "" || /^\+?[\d\s().-]{6,}$/.test(value), { error: "invalid_phone" })

export const engageSchema = z
  .object({
    kind: z.enum(ENGAGE_KINDS, { error: "invalid_choice" }),
    name: requiredText(ENGAGE_LIMITS.name.min, ENGAGE_LIMITS.name.max),
    email: emailField,
    phone: phoneField,
    organization: z.string().trim().max(ENGAGE_LIMITS.organization.max, { error: "too_long" }),
    message: requiredText(ENGAGE_LIMITS.message.min, ENGAGE_LIMITS.message.max),
  })
  // A partnership comes from an organisation: its name is required then.
  .refine((data) => data.kind !== "partnership" || data.organization !== "", {
    path: ["organization"],
    error: "required",
  })

export type EngageMessage = z.infer<typeof engageSchema>
export type EngageValues = Partial<Record<EngageField, string>>
export type FieldErrors<F extends string> = Partial<Record<F, FormErrorCode>>

export function readString(formData: FormData, name: string): string {
  const value = formData.get(name)
  return typeof value === "string" ? value : ""
}

/** True for a bot: the hidden trap is filled, or the form came back faster than a person can type. */
export function looksLikeSpam(formData: FormData, now: number): boolean {
  if (readString(formData, HONEYPOT_FIELD).trim() !== "") return true
  // Without JavaScript the field stays empty: such visitors are let through.
  const startedAt = Number(readString(formData, STARTED_AT_FIELD))
  return startedAt > 0 && now - startedAt < MIN_FILL_TIME_MS
}

export function isFormErrorCode(code: string): code is FormErrorCode {
  return (FORM_ERROR_CODES as readonly string[]).includes(code)
}

/** First error per field, as codes. */
export function fieldErrorsOf<F extends string>(issues: z.core.$ZodIssue[], fallback: FormErrorCode = "required") {
  const errors: FieldErrors<F> = {}
  for (const issue of issues) {
    const field = issue.path[0] as F
    if (errors[field]) continue
    errors[field] = isFormErrorCode(issue.message) ? issue.message : fallback
  }
  return errors
}

export type ParsedEngageForm =
  | { kind: "valid"; message: EngageMessage }
  | { kind: "invalid"; fieldErrors: FieldErrors<EngageField>; values: EngageValues }
  | { kind: "spam" }

/** Reads, screens and validates a submitted "S'engager" form. */
export function parseEngageForm(formData: FormData, now: number = Date.now()): ParsedEngageForm {
  if (looksLikeSpam(formData, now)) return { kind: "spam" }
  const values = Object.fromEntries(ENGAGE_FIELDS.map((field) => [field, readString(formData, field)])) as Record<
    EngageField,
    string
  >
  const result = engageSchema.safeParse(values)
  if (result.success) return { kind: "valid", message: result.data }
  return { kind: "invalid", fieldErrors: fieldErrorsOf<EngageField>(result.error.issues), values }
}
