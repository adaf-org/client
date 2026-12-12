"use client"

import { useEffect, useRef, type RefObject } from "react"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { HONEYPOT_FIELD, LOCALE_FIELD, STARTED_AT_FIELD } from "@/lib/schemas/contact"
import type { FormErrorCode } from "@/lib/schemas/engage"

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
