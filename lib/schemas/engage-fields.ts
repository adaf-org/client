import type { DocumentRequest } from "@/lib/schemas/files"

/**
 * S'engager form fields, choices, limits and error codes, without zod, so the
 * form in the browser can use them without loading the validation library.
 * The schemas are in lib/schemas/engage.ts (server).
 */

export const ENGAGE_KINDS = ["partnership", "volunteering"] as const
export type EngageKind = (typeof ENGAGE_KINDS)[number]

/** Anchor of each kind's option in the form: the page's "ways" links go there, and the kind gets checked. */
export const kindAnchor = (kind: EngageKind) => `write-${kind}`

export const ORGANIZATION_TYPES = ["public", "donor", "company", "ngo", "academic", "other"] as const
export const CONTRIBUTIONS = ["funding", "expertise", "in_kind", "research", "other"] as const
export const SKILLS = ["training", "finance", "digital", "communication", "agriculture", "social", "research"] as const
export const AVAILABILITIES = ["hours_month", "days_week", "mission", "months"] as const
export const WORK_MODES = ["on_site", "remote", "both"] as const

/** The document each kind may join, never required. */
export const ENGAGE_DOCUMENTS = {
  partnership: [{ doc: "profile", required: false }],
  volunteering: [{ doc: "cv", required: false }],
} as const satisfies Record<EngageKind, readonly DocumentRequest[]>

const SHARED_FIELDS = ["kind", "name", "email", "phone", "city"] as const
const KIND_FIELDS = {
  partnership: ["organization", "org_type", "role", "org_website", "contribution"],
  volunteering: ["skills", "availability", "mode"],
} as const satisfies Record<EngageKind, readonly string[]>

/** Text fields, in form order. Multiple choices arrive as one comma-separated value. */
export const ENGAGE_TEXT_FIELDS = [...SHARED_FIELDS, ...KIND_FIELDS.partnership, ...KIND_FIELDS.volunteering, "message"] as const
export type EngageTextField = (typeof ENGAGE_TEXT_FIELDS)[number]
export type EngageField = EngageTextField | "profile" | "cv"
/** Every field, in form order, for the error summary. */
export const ENGAGE_FIELDS: readonly EngageField[] = [...ENGAGE_TEXT_FIELDS, "profile", "cv"]

export const FORM_ERROR_CODES = [
  "required",
  "too_short",
  "too_long",
  "invalid_email",
  "invalid_phone",
  "invalid_url",
  "invalid_choice",
  "choose_one",
  "invalid_date",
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
  city: { min: 2, max: 120 },
  organization: { min: 2, max: 160 },
  role: { max: 120 },
  org_website: { max: 200 },
  message: { min: 20, max: 5000 },
} as const
