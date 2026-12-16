"use client"

import { useActionState, useEffect, useRef } from "react"
import { sendContactMessage, type ContactFormState } from "@/actions/contact"
import { FormField, fieldControlClass } from "@/components/ds/FormField"
import { PrivacyNote } from "@/components/ds/PrivacyNote"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import {
  CONTACT_FIELDS,
  CONTACT_LIMITS,
  CONTACT_SUBJECTS,
  HONEYPOT_FIELD,
  LOCALE_FIELD,
  STARTED_AT_FIELD,
  type ContactField,
} from "@/lib/schemas/contact-fields"

interface ContactFormProps {
  locale: Locale
  labels: Dictionary["contact"]
  /** Address offered when sending fails. */
  fallbackEmail?: string
  /** This page's URL, to write another message (works without JavaScript). */
  pageHref: string
}

const initialState: ContactFormState = { status: "idle" }

export function ContactForm({ locale, labels, fallbackEmail, pageHref }: Readonly<ContactFormProps>) {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState)
  const startedAtRef = useRef<HTMLInputElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const sentRef = useRef<HTMLHeadingElement>(null)

  // Time the visitor started; a submission sooner than a person could type is spam.
  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now())
  }, [])

  // Move focus to the outcome so keyboard and screen-reader users hear it.
  useEffect(() => {
    if (state.status === "invalid" || state.status === "failed") summaryRef.current?.focus()
    if (state.status === "sent") sentRef.current?.focus()
  }, [state])

  if (state.status === "sent") {
    return (
      <div className="rounded-lg border-t-[3px] border-heart bg-white p-6 md:p-8" role="status">
        <h3 ref={sentRef} tabIndex={-1} className="text-2xl outline-none">
          {labels.sent_title}
        </h3>
        <p className="mt-3 text-lg">{labels.sent_body}</p>
        <Button asChild variant="outline" className="mt-6">
          <a href={pageHref}>{labels.send_another}</a>
        </Button>
      </div>
    )
  }

  const values = state.status === "invalid" || state.status === "failed" ? state.values : {}
  const errors = state.status === "invalid" ? state.fieldErrors : {}
  const invalidFields = CONTACT_FIELDS.filter((field) => errors[field])
  const errorText = (field: ContactField) => {
    const code = errors[field]
    return code ? labels.errors[code] : undefined
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6" aria-describedby="contact-form-note">
      <p id="contact-form-note" className="text-muted-ink">
        {labels.form_note}
      </p>

      {state.status === "invalid" && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-md border-2 border-heart-ink bg-white p-5 outline-none">
          <p className="font-semibold text-ink">{labels.error_summary.replace("{count}", String(invalidFields.length))}</p>
          <ul className="mt-2 list-disc pl-5">
            {invalidFields.map((field) => (
              <li key={field}>
                <a href={`#field-${field}`} className="text-heart-ink underline">
                  {labels.error_item.replace("{field}", labels.fields[field]).replace("{error}", errorText(field) ?? "")}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {state.status === "failed" && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-md border-2 border-heart-ink bg-white p-5 outline-none">
          <p className="font-semibold text-ink">{labels.failed_title}</p>
          {fallbackEmail && (
            <p className="mt-2">
              {labels.failed_body}{" "}
              <a href={`mailto:${fallbackEmail}`} className="font-semibold text-heart-ink underline">
                {fallbackEmail}
              </a>
            </p>
          )}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField name="name" label={labels.fields.name} required requiredLabel={labels.required} error={errorText("name")}>
          {(control) => (
            <input
              {...control}
              type="text"
              autoComplete="name"
              maxLength={CONTACT_LIMITS.name.max}
              defaultValue={values.name}
              className={fieldControlClass}
            />
          )}
        </FormField>

        <FormField name="email" label={labels.fields.email} required requiredLabel={labels.required} error={errorText("email")}>
          {(control) => (
            <input
              {...control}
              type="email"
              autoComplete="email"
              inputMode="email"
              spellCheck={false}
              maxLength={CONTACT_LIMITS.email.max}
              defaultValue={values.email}
              className={fieldControlClass}
            />
          )}
        </FormField>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          name="organization"
          label={labels.fields.organization}
          requiredLabel={labels.required}
          hint={labels.hints.organization}
          error={errorText("organization")}
        >
          {(control) => (
            <input
              {...control}
              type="text"
              autoComplete="organization"
              maxLength={CONTACT_LIMITS.organization.max}
              defaultValue={values.organization}
              className={fieldControlClass}
            />
          )}
        </FormField>

        <FormField name="subject" label={labels.fields.subject} required requiredLabel={labels.required} error={errorText("subject")}>
          {(control) => (
            <select {...control} defaultValue={values.subject ?? ""} className={`${fieldControlClass} min-h-12`}>
              <option value="" disabled>
                {labels.choose_subject}
              </option>
              {CONTACT_SUBJECTS.map((subject) => (
                <option key={subject} value={subject}>
                  {labels.subjects[subject]}
                </option>
              ))}
            </select>
          )}
        </FormField>
      </div>

      <FormField
        name="message"
        label={labels.fields.message}
        required
        requiredLabel={labels.required}
        hint={labels.hints.message}
        error={errorText("message")}
      >
        {(control) => (
          <textarea
            {...control}
            rows={7}
            maxLength={CONTACT_LIMITS.message.max}
            defaultValue={values.message}
            className={`${fieldControlClass} resize-y`}
          />
        )}
      </FormField>

      {/* Spam traps: invisible to people, filled by many bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          {labels.honeypot}
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input type="hidden" name={LOCALE_FIELD} value={locale} />
      <input ref={startedAtRef} type="hidden" name={STARTED_AT_FIELD} defaultValue="" />

      <PrivacyNote locale={locale} text={labels.privacy} linkLabel={labels.privacy_link} />

      <div>
        <Button type="submit" size="lg" disabled={pending} aria-disabled={pending}>
          {pending ? labels.sending : labels.submit}
        </Button>
      </div>
    </form>
  )
}
