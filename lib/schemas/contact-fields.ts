/**
 * Contact form fields, limits and hidden-field names, without zod, so the
 * form in the browser can use them without loading the validation library.
 * The schema itself is in lib/schemas/contact.ts (server).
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
