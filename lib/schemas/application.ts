import { z } from "zod"
import {
  ENGAGE_LIMITS,
  emailField,
  fieldErrorsOf,
  looksLikeSpam,
  phoneField,
  readString,
  requiredText,
  type FieldErrors,
  type FormErrorCode,
} from "@/lib/schemas/engage"

/**
 * Application to an opportunity, with a CV. The CV is e-mailed to ADAF and
 * never stored by the site. Its size limit stays under Vercel's 4.5 MB cap on
 * a request body (next.config.ts allows 4.4 MB for server actions).
 */

export const APPLICATION_FIELDS = ["name", "email", "phone", "message", "cv", "consent"] as const
export type ApplicationField = (typeof APPLICATION_FIELDS)[number]

export const CV_MAX_BYTES = 4 * 1024 * 1024
export const CV_TYPES = {
  "application/pdf": ".pdf",
  "application/msword": ".doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
} as const
/** For the file input's accept attribute. */
export const CV_ACCEPT = [...Object.keys(CV_TYPES), ...Object.values(CV_TYPES)].join(",")

/** Hidden field naming the opportunity. */
export const OPPORTUNITY_FIELD = "opportunity"

const textSchema = z.object({
  name: requiredText(ENGAGE_LIMITS.name.min, ENGAGE_LIMITS.name.max),
  email: emailField,
  phone: phoneField,
  message: requiredText(ENGAGE_LIMITS.message.min, ENGAGE_LIMITS.message.max),
  consent: z.literal("on", { error: "consent_required" }),
})

export interface ApplicationCv {
  filename: string
  contentType: string
  content: Buffer
}

export type ApplicationMessage = Omit<z.infer<typeof textSchema>, "consent"> & { cv: ApplicationCv }
export type ApplicationValues = Partial<Record<Exclude<ApplicationField, "cv" | "consent">, string>>

export type ParsedApplication =
  | { kind: "valid"; message: ApplicationMessage }
  | { kind: "invalid"; fieldErrors: FieldErrors<ApplicationField>; values: ApplicationValues }
  | { kind: "spam" }

/** The file's type, from its MIME type or, when the browser gives none, its extension. */
function cvType(file: Pick<File, "type" | "name">): keyof typeof CV_TYPES | null {
  if (file.type in CV_TYPES) return file.type as keyof typeof CV_TYPES
  const extension = file.name.toLowerCase().match(/\.[a-z]+$/)?.[0]
  const match = Object.entries(CV_TYPES).find(([, ext]) => ext === extension)
  const generic = file.type === "" || file.type === "application/octet-stream"
  return match && generic ? (match[0] as keyof typeof CV_TYPES) : null
}

/**
 * What is wrong with a chosen CV, if anything. The form runs it in the browser
 * too: a file over the server's body limit would otherwise fail the whole page
 * before the action can answer.
 */
export function cvProblem(file: Pick<File, "size" | "type" | "name"> | null | undefined): FormErrorCode | null {
  if (!file || file.size === 0) return "file_required"
  if (file.size > CV_MAX_BYTES) return "file_too_large"
  return cvType(file) ? null : "file_type"
}

/** A plain ASCII file name for the attachment: "CV - Awa Mbarga.pdf". */
export function cvFilename(name: string, type: keyof typeof CV_TYPES): string {
  const plain = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9 '-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60)
  return `CV - ${plain || "candidat"}${CV_TYPES[type]}`
}

/** Reads, screens and validates an application; the CV is checked for presence, size and type. */
export async function parseApplicationForm(formData: FormData, now: number = Date.now()): Promise<ParsedApplication> {
  if (looksLikeSpam(formData, now)) return { kind: "spam" }

  const values = {
    name: readString(formData, "name"),
    email: readString(formData, "email"),
    phone: readString(formData, "phone"),
    message: readString(formData, "message"),
  }
  const result = textSchema.safeParse({ ...values, consent: readString(formData, "consent") })
  const fieldErrors: FieldErrors<ApplicationField> = result.success
    ? {}
    : fieldErrorsOf<ApplicationField>(result.error.issues)

  const entry = formData.get("cv")
  const file = entry instanceof File ? entry : null
  const problem = cvProblem(file)
  const type = file && !problem ? cvType(file) : null
  let cv: ApplicationCv | null = null
  if (problem || !file || !type) fieldErrors.cv = problem ?? "file_type"
  else
    cv = {
      filename: cvFilename(values.name, type),
      contentType: type,
      content: Buffer.from(await file.arrayBuffer()),
    }

  if (!result.success || !cv) return { kind: "invalid", fieldErrors, values }
  const { consent: _consent, ...text } = result.data
  void _consent
  return { kind: "valid", message: { ...text, cv } }
}
