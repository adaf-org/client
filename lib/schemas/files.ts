import type { FormErrorCode } from "@/lib/schemas/engage"

/**
 * Documents the S'engager forms accept. Files are e-mailed to ADAF and never
 * stored by the site. All the files of one submission share one budget, kept
 * under Vercel's 4.5 MB cap on a request body (next.config.ts allows 4.4 MB
 * for server actions, the text fields included).
 */

/** Every document a form can ask for. Labels: dictionaries → engage.documents. */
export const DOCUMENT_KEYS = ["cv", "letter", "diploma", "enrolment", "proposal", "profile", "budget", "legal"] as const
export type DocumentKey = (typeof DOCUMENT_KEYS)[number]

/** A document asked for, and whether it is needed to send the form. */
export interface DocumentRequest {
  doc: DocumentKey
  required: boolean
}

/** Total of the files of one submission. */
export const FILES_MAX_BYTES = 4 * 1024 * 1024

export const FILE_TYPES = {
  "application/pdf": ".pdf",
  "application/msword": ".doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
} as const
export type FileType = keyof typeof FILE_TYPES

/** For the file input's accept attribute. */
export const FILE_ACCEPT = [...Object.keys(FILE_TYPES), ...Object.values(FILE_TYPES)].join(",")

type FileLike = Pick<File, "size" | "type" | "name">

/** The file's type, from its MIME type or, when the browser gives none, its extension. */
export function fileType(file: Pick<File, "type" | "name">): FileType | null {
  if (file.type in FILE_TYPES) return file.type as FileType
  const extension = file.name.toLowerCase().match(/\.[a-z]+$/)?.[0]
  const match = Object.entries(FILE_TYPES).find(([, ext]) => ext === extension)
  const generic = file.type === "" || file.type === "application/octet-stream"
  return match && generic ? (match[0] as FileType) : null
}

const isEmpty = (file: FileLike | null | undefined): file is null | undefined => !file || file.size === 0

/**
 * What is wrong with the files of a form, per field. The form runs it in the
 * browser too: files over the server's body limit would otherwise fail the
 * whole page before the action can answer. Over the total, the largest file
 * carries the error, as the one worth shrinking.
 */
export function filesProblems(
  requests: readonly DocumentRequest[],
  files: Partial<Record<DocumentKey, FileLike | null>>,
): Partial<Record<DocumentKey, FormErrorCode>> {
  const problems: Partial<Record<DocumentKey, FormErrorCode>> = {}
  let total = 0
  let largest: DocumentKey | null = null
  for (const { doc, required } of requests) {
    const file = files[doc]
    if (isEmpty(file)) {
      if (required) problems[doc] = "file_required"
      continue
    }
    if (!fileType(file)) problems[doc] = "file_type"
    total += file.size
    if (!largest || file.size > (files[largest]?.size ?? 0)) largest = doc
  }
  if (total > FILES_MAX_BYTES && largest && !problems[largest]) problems[largest] = "file_too_large"
  return problems
}

/**
 * "1,2 Mo" / "1.2 MB", for the running total under the files. Rounded up to
 * the tenth, so a total just over the limit never reads as the limit itself.
 */
export function formatSize(bytes: number, locale: "fr" | "en"): string {
  const tenths = Math.ceil(bytes / (1024 * 1024) / 0.1)
  const value = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-GB", { maximumFractionDigits: 1 }).format(
    tenths / 10,
  )
  return `${value} ${locale === "fr" ? "Mo" : "MB"}`
}

/** A plain ASCII file name for an attachment: "CV - Awa Mbarga.pdf". */
export function attachmentName(label: string, owner: string, type: FileType): string {
  const plain = (text: string) =>
    text
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^A-Za-z0-9 '-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  return `${plain(label)} - ${plain(owner).slice(0, 60) || "candidat"}${FILE_TYPES[type]}`
}

export interface Attachment {
  doc: DocumentKey
  filename: string
  contentType: FileType
  content: Buffer
}

/**
 * Reads and checks the requested files of a submission. Returns the files
 * ready to attach, or the errors per field.
 */
export async function readDocuments(
  formData: FormData,
  requests: readonly DocumentRequest[],
  { owner, label }: { owner: string; label: (doc: DocumentKey) => string },
): Promise<{ attachments: Attachment[]; errors: Partial<Record<DocumentKey, FormErrorCode>> }> {
  const files: Partial<Record<DocumentKey, File | null>> = {}
  for (const { doc } of requests) {
    const entry = formData.get(doc)
    files[doc] = entry instanceof File ? entry : null
  }
  const errors = filesProblems(requests, files)
  const attachments: Attachment[] = []
  if (Object.keys(errors).length > 0) return { attachments, errors }
  for (const { doc } of requests) {
    const file = files[doc]
    const type = file && file.size > 0 ? fileType(file) : null
    if (!file || !type) continue
    attachments.push({
      doc,
      filename: attachmentName(label(doc), owner, type),
      contentType: type,
      content: Buffer.from(await file.arrayBuffer()),
    })
  }
  return { attachments, errors }
}
