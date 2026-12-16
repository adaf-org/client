import { z } from "zod"
import { HONEYPOT_FIELD, MIN_FILL_TIME_MS, STARTED_AT_FIELD } from "@/lib/schemas/contact-fields"
import {
  AVAILABILITIES,
  CONTRIBUTIONS,
  ENGAGE_KINDS,
  ENGAGE_LIMITS,
  ENGAGE_TEXT_FIELDS,
  FORM_ERROR_CODES,
  ORGANIZATION_TYPES,
  SKILLS,
  WORK_MODES,
  type EngageField,
  type EngageKind,
  type EngageTextField,
  type FormErrorCode,
} from "@/lib/schemas/engage-fields"

/**
 * "S'engager" form: a partnership proposal or a volunteering offer. The
 * shared fields come first, then the ones of the chosen kind; the other
 * kind's fields are ignored. Errors are codes, shown in the visitor's
 * language (dictionaries → engage.errors, then contact.errors).
 */

export * from "@/lib/schemas/engage-fields"

/** Fields read as a list of checked boxes. */
const MULTIPLE = new Set<string>(["contribution", "skills"])

export const requiredText = (min: number, max: number) =>
  z.string().trim().min(1, { error: "required" }).min(min, { error: "too_short" }).max(max, { error: "too_long" })

export const optionalText = (max: number) => z.string().trim().max(max, { error: "too_long" })

export const emailField = z
  .string()
  .trim()
  .min(1, { error: "required" })
  .max(ENGAGE_LIMITS.email.max, { error: "too_long" })
  .pipe(z.email({ error: "invalid_email" }))

const PHONE = /^\+?[\d\s().-]{6,}$/

/** Optional; digits, spaces, dots, dashes, brackets and a leading +. */
export const phoneField = z
  .string()
  .trim()
  .max(ENGAGE_LIMITS.phone.max, { error: "too_long" })
  .refine((value) => value === "" || PHONE.test(value), { error: "invalid_phone" })

export const requiredPhoneField = z
  .string()
  .trim()
  .min(1, { error: "required" })
  .max(ENGAGE_LIMITS.phone.max, { error: "too_long" })
  .refine((value) => PHONE.test(value), { error: "invalid_phone" })

/** Optional web address; "adaf-cm.com" is read as "https://adaf-cm.com". */
const websiteField = optionalText(ENGAGE_LIMITS.org_website.max)
  .transform((value) => (value === "" || /^https?:\/\//i.test(value) ? value : `https://${value}`))
  .refine((value) => value === "" || z.url({ protocol: /^https?$/ }).safeParse(value).success, {
    error: "invalid_url",
  })

/** One option of a list or radio group; empty when none is picked. */
const choice = <T extends readonly [string, ...string[]]>(options: T) => z.enum(options, { error: "invalid_choice" })

/** Checked boxes, comma-separated; each must be one of the options. */
const choices = <T extends readonly [string, ...string[]]>(options: T, { min }: { min: number }) =>
  z
    .string()
    .transform((value) => value.split(",").filter(Boolean))
    .pipe(
      z
        .array(z.enum(options, { error: "invalid_choice" }))
        .min(min, { error: "choose_one" })
        .transform((list) => [...new Set(list)]),
    )

const sharedSchema = z.object({
  kind: z.enum(ENGAGE_KINDS, { error: "invalid_choice" }),
  name: requiredText(ENGAGE_LIMITS.name.min, ENGAGE_LIMITS.name.max),
  email: emailField,
  phone: phoneField,
  city: requiredText(ENGAGE_LIMITS.city.min, ENGAGE_LIMITS.city.max),
  message: requiredText(ENGAGE_LIMITS.message.min, ENGAGE_LIMITS.message.max),
})

const partnershipSchema = z.object({
  organization: requiredText(ENGAGE_LIMITS.organization.min, ENGAGE_LIMITS.organization.max),
  org_type: choice(ORGANIZATION_TYPES),
  role: optionalText(ENGAGE_LIMITS.role.max),
  org_website: websiteField,
  contribution: choices(CONTRIBUTIONS, { min: 0 }),
})

const volunteeringSchema = z.object({
  skills: choices(SKILLS, { min: 1 }),
  availability: choice(AVAILABILITIES),
  mode: choice(WORK_MODES),
})

type Shared = Omit<z.infer<typeof sharedSchema>, "kind">
export type PartnershipDetails = z.infer<typeof partnershipSchema>
export type VolunteeringDetails = z.infer<typeof volunteeringSchema>
export type EngageMessage =
  | (Shared & { kind: "partnership" } & PartnershipDetails)
  | (Shared & { kind: "volunteering" } & VolunteeringDetails)

export type EngageValues = Partial<Record<EngageTextField, string>>
export type FieldErrors<F extends string> = Partial<Record<F, FormErrorCode>>

export function readString(formData: FormData, name: string): string {
  if (MULTIPLE.has(name)) {
    return formData
      .getAll(name)
      .filter((value): value is string => typeof value === "string")
      .join(",")
  }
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

export type ParsedEngageText =
  | { kind: "valid"; message: EngageMessage }
  | { kind: "invalid"; fieldErrors: FieldErrors<EngageField>; values: EngageValues }
  | { kind: "spam" }

/** Reads, screens and validates the text of a submitted "S'engager" form (its file is read by the action). */
export function parseEngageForm(formData: FormData, now: number = Date.now()): ParsedEngageText {
  if (looksLikeSpam(formData, now)) return { kind: "spam" }
  const values = Object.fromEntries(ENGAGE_TEXT_FIELDS.map((field) => [field, readString(formData, field)])) as Record<
    EngageTextField,
    string
  >

  const shared = sharedSchema.safeParse(values)
  const errors: FieldErrors<EngageField> = shared.success ? {} : fieldErrorsOf<EngageField>(shared.error.issues)
  // The kind's own fields are checked only once the kind is known.
  const kind = (ENGAGE_KINDS as readonly string[]).includes(values.kind) ? (values.kind as EngageKind) : null
  const details = kind === "partnership" ? partnershipSchema.safeParse(values) : kind ? volunteeringSchema.safeParse(values) : null
  if (details && !details.success) Object.assign(errors, fieldErrorsOf<EngageField>(details.error.issues))

  if (!shared.success || !details?.success) return { kind: "invalid", fieldErrors: errors, values }
  return { kind: "valid", message: { ...shared.data, ...details.data } as EngageMessage }
}
