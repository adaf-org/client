"use client"

import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react"
import { FormField, fieldControlClass } from "@/components/ds/FormField"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { HONEYPOT_FIELD, LOCALE_FIELD, STARTED_AT_FIELD } from "@/lib/schemas/contact-fields"
import type { FormErrorCode } from "@/lib/schemas/engage-fields"
import {
  FILE_ACCEPT,
  FILES_MAX_BYTES,
  filesProblems,
  formatSize,
  type DocumentKey,
  type DocumentRequest,
} from "@/lib/schemas/files"
import { cn } from "@/lib/utils"

/** Parts shared by the S'engager forms; they follow the contact form's pattern. */

type CommonLabels = Dictionary["contact"]
type EngageLabels = Dictionary["engage"]

/** Error messages per code: the contact form's, then this page's. */
export function errorMessages(common: CommonLabels, labels: EngageLabels): Record<FormErrorCode, string> {
  return { ...common.errors, ...labels.errors }
}

/** Focus the outcome after a submission, so keyboard and screen-reader users hear it. */
export function useOutcomeFocus(status: string) {
  const summaryRef = useRef<HTMLDivElement>(null)
  const sentRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (status === "invalid" || status === "failed" || status === "closed") summaryRef.current?.focus()
    if (status === "sent") sentRef.current?.focus()
  }, [status])
  return { summaryRef, sentRef }
}

const noticeClass = "rounded-md border-2 border-heart-ink bg-white p-5 outline-none"

export function ErrorSummary({
  summaryRef,
  common,
  items,
}: Readonly<{
  summaryRef: RefObject<HTMLDivElement | null>
  common: CommonLabels
  /** Field name, label and error message of each invalid field, in form order. */
  items: { field: string; label: string; error: string }[]
}>) {
  return (
    <div ref={summaryRef} tabIndex={-1} role="alert" className={noticeClass}>
      <p className="font-semibold text-ink">{common.error_summary.replace("{count}", String(items.length))}</p>
      <ul className="mt-2 list-disc pl-5">
        {items.map((item) => (
          <li key={item.field}>
            <a href={`#field-${item.field}`} className="text-heart-ink underline">
              {common.error_item.replace("{field}", item.label).replace("{error}", item.error)}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Notice({
  summaryRef,
  title,
  children,
}: Readonly<{ summaryRef: RefObject<HTMLDivElement | null>; title: string; children?: React.ReactNode }>) {
  return (
    <div ref={summaryRef} tabIndex={-1} role="alert" className={noticeClass}>
      <p className="font-semibold text-ink">{title}</p>
      {children && <p className="mt-2">{children}</p>}
    </div>
  )
}

export function FallbackEmail({ common, email }: Readonly<{ common: CommonLabels; email?: string }>) {
  if (!email) return null
  return (
    <>
      {common.failed_body}{" "}
      <a href={`mailto:${email}`} className="font-semibold text-heart-ink underline">
        {email}
      </a>
    </>
  )
}

export function SentPanel({
  sentRef,
  title,
  body,
  again,
}: Readonly<{
  sentRef: RefObject<HTMLHeadingElement | null>
  title: string
  body: string
  /** Link to fill the form again (works without JavaScript). */
  again?: { href: string; label: string }
}>) {
  return (
    <div className="rounded-lg border-t-[3px] border-heart bg-white p-6 md:p-8" role="status">
      <h3 ref={sentRef} tabIndex={-1} className="text-2xl outline-none">
        {title}
      </h3>
      <p className="mt-3 text-lg">{body}</p>
      {again && (
        <Button asChild variant="outline" className="mt-6">
          <a href={again.href}>{again.label}</a>
        </Button>
      )}
    </div>
  )
}

/** Spam traps (invisible to people, filled by many bots), plus the page language. */
export function HiddenFields({ locale, common }: Readonly<{ locale: Locale; common: CommonLabels }>) {
  const startedAtRef = useRef<HTMLInputElement>(null)
  // Time the visitor started; a submission sooner than a person could type is spam.
  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now())
  }, [])

  return (
    <>
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          {common.honeypot}
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input type="hidden" name={LOCALE_FIELD} value={locale} />
      <input ref={startedAtRef} type="hidden" name={STARTED_AT_FIELD} defaultValue="" />
    </>
  )
}

/** A titled group of fields; groups after the first are set apart by a rule. */
export function FieldGroup({
  legend,
  className,
  children,
  ...rest
}: Readonly<{ legend: string; className?: string; children: ReactNode; "data-kind-part"?: string }>) {
  return (
    <fieldset className={cn("flex flex-col gap-6 border-t border-line pt-8 first:border-t-0 first:pt-0", className)} {...rest}>
      <legend className="float-left w-full text-xl font-semibold text-ink">{legend}</legend>
      {children}
    </fieldset>
  )
}

/** Radio buttons or checkboxes under one legend, with the hint and the error of the group. */
export function ChoiceGroup({
  name,
  type,
  legend,
  options,
  checked,
  required,
  requiredLabel,
  hint,
  error,
  columns = 2,
}: Readonly<{
  name: string
  type: "radio" | "checkbox"
  legend: string
  options: { value: string; label: string }[]
  /** Values checked when the form comes back. */
  checked: readonly string[]
  required?: boolean
  requiredLabel: string
  hint?: string
  error?: string
  columns?: 1 | 2 | 3
}>) {
  const id = `field-${name}`
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined
  return (
    <fieldset aria-describedby={describedBy} className="flex flex-col gap-2">
      <legend className="float-left w-full font-semibold text-ink">
        {legend}
        {required && (
          <>
            {" "}
            <span aria-hidden="true" className="text-heart-ink">
              *
            </span>
            <span className="sr-only">{requiredLabel}</span>
          </>
        )}
      </legend>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-ink">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-semibold text-heart-ink">
          {error}
        </p>
      )}
      <div
        className={cn(
          "grid gap-x-6 gap-y-1",
          columns >= 2 && "sm:grid-cols-2",
          columns === 3 && "lg:grid-cols-3",
        )}
      >
        {options.map((option, index) => (
          <label key={option.value} className="flex min-h-11 cursor-pointer items-center gap-3 py-1 text-ink">
            <input
              type={type}
              name={name}
              value={option.value}
              // The error summary links to the first box of the group.
              id={index === 0 ? id : undefined}
              defaultChecked={checked.includes(option.value)}
              aria-invalid={error ? true : undefined}
              className="size-5 shrink-0 accent-brand"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** A list of values, as they come back after a round trip (multiple choices are comma-separated). */
export const listOf = (value: string | undefined) => (value ? value.split(",") : [])

/**
 * Checks the chosen files in the browser, as the server will: types, and the
 * 4 MB budget shared by all the files of the form. A missing required file
 * is left to the server, which reports it with the other fields.
 */
export function useDocumentCheck(requests: readonly DocumentRequest[]) {
  const formRef = useRef<HTMLFormElement>(null)
  const [problems, setProblems] = useState<Partial<Record<DocumentKey, FormErrorCode>>>({})
  const [total, setTotal] = useState(0)

  const check = useCallback(() => {
    const form = formRef.current
    if (!form) return {}
    const files: Partial<Record<DocumentKey, File | null>> = {}
    let sum = 0
    for (const { doc } of requests) {
      const input = form.elements.namedItem(doc)
      const file = input instanceof HTMLInputElement ? (input.files?.[0] ?? null) : null
      files[doc] = file
      sum += file?.size ?? 0
    }
    const found = filesProblems(
      requests.map((request) => ({ ...request, required: false })),
      files,
    )
    setProblems(found)
    setTotal(sum)
    return found
  }, [requests])

  /** For the form's onSubmit: stops a submission the server would refuse, and points at the file. */
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    const found = check()
    const first = requests.find(({ doc }) => found[doc])
    if (!first) return
    event.preventDefault()
    const input = formRef.current?.elements.namedItem(first.doc)
    if (input instanceof HTMLElement) input.focus()
  }

  return { formRef, problems, total, check, onSubmit }
}

export function FileField({
  request,
  labels,
  requiredLabel,
  error,
  onChange,
}: Readonly<{
  request: DocumentRequest
  labels: EngageLabels
  requiredLabel: string
  error?: string
  onChange: () => void
}>) {
  const { doc, required } = request
  const text = labels.documents[doc]
  const optional = labels.optional.charAt(0).toUpperCase() + labels.optional.slice(1)
  return (
    <FormField
      name={doc}
      label={text.label}
      required={required}
      requiredLabel={requiredLabel}
      hint={required ? text.hint : `${optional}. ${text.hint}`}
      error={error}
    >
      {(control) => (
        <input
          {...control}
          // Chrome reports an empty required file input as invalid on its own: say so only after a check.
          aria-invalid={error ? true : false}
          type="file"
          accept={FILE_ACCEPT}
          onChange={onChange}
          className={cn(
            fieldControlClass,
            "cursor-pointer py-2 file:mr-4 file:cursor-pointer file:rounded file:border-0 file:bg-mist file:px-3 file:py-1.5 file:font-semibold file:text-ink hover:file:bg-brand-200",
          )}
        />
      )}
    </FormField>
  )
}

/** The rule for files, then how much of the budget the chosen files use. */
export function FilesNote({
  labels,
  locale,
  total,
  again,
}: Readonly<{ labels: EngageLabels; locale: Locale; total: number; again: boolean }>) {
  const over = total > FILES_MAX_BYTES
  return (
    <div className="flex flex-col gap-1 text-sm text-muted-ink">
      <p>{labels.hints.files}</p>
      {again && <p className="font-semibold text-ink">{labels.hints.files_again}</p>}
      <p aria-live="polite" className={cn(total === 0 && "sr-only", over && "font-semibold text-heart-ink")}>
        {total > 0 &&
          labels.files_total
            .replace("{size}", formatSize(total, locale))
            .replace("{max}", formatSize(FILES_MAX_BYTES, locale))}
      </p>
    </div>
  )
}
