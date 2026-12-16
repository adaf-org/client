import type { OpportunityKind } from "@/lib/opportunities"
import type { DocumentKey, DocumentRequest } from "@/lib/schemas/files"

/**
 * Application form fields and limits, without zod, so the form in the browser
 * can use them without loading the validation library. The schema is in
 * lib/schemas/application.ts (server).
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
