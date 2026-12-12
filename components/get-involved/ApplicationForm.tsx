"use client"

import { useActionState, useRef, useState, type FormEvent } from "react"
import { sendApplication, type ApplicationFormState } from "@/actions/engage"
import { FormField, fieldControlClass } from "@/components/ds/FormField"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import {
  APPLICATION_FIELDS,
  CV_ACCEPT,
  OPPORTUNITY_FIELD,
  cvProblem,
  type ApplicationField,
} from "@/lib/schemas/application"
import { ENGAGE_LIMITS, type FormErrorCode } from "@/lib/schemas/engage"
import {
  ErrorSummary,
  FallbackEmail,
  HiddenFields,
  Notice,
  SentPanel,
  errorMessages,
  useOutcomeFocus,
} from "./FormParts"

interface ApplicationFormProps {
  locale: Locale
  /** The opportunity applied for. */
  slug: string
  labels: Dictionary["engage"]
  common: Dictionary["contact"]
  fallbackEmail?: string
}

const initialState: ApplicationFormState = { status: "idle" }

/** Application with a CV, e-mailed to ADAF; the site keeps no copy. */
export function ApplicationForm({ locale, slug, labels, common, fallbackEmail }: Readonly<ApplicationFormProps>) {
  const [state, formAction, pending] = useActionState(sendApplication, initialState)
  const { summaryRef, sentRef } = useOutcomeFocus(state.status)
  // Checked here before sending: a file over the server's body limit would fail the whole page.
  const [cvError, setCvError] = useState<FormErrorCode | null>(null)
  const cvRef = useRef<HTMLInputElement>(null)
  const checkCv = () => {
    const problem = cvProblem(cvRef.current?.files?.[0])
    // A missing CV is left to the server, which reports it with the other fields.
    const blocking = problem === "file_required" ? null : problem
    setCvError(blocking)
    return blocking
  }
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!checkCv()) return
    event.preventDefault()
    cvRef.current?.focus()
  }

  if (state.status === "sent") {
    return <SentPanel sentRef={sentRef} title={labels.apply_sent_title} body={labels.apply_sent_body} />
  }
  if (state.status === "closed") {
    return <Notice summaryRef={summaryRef} title={labels.apply_closed} />
  }

  const values = state.status === "invalid" || state.status === "failed" ? state.values : {}
  const errors = state.status === "invalid" ? state.fieldErrors : {}
  const messages = errorMessages(common, labels)
  const errorText = (field: ApplicationField) => {
    const code = field === "cv" ? (cvError ?? errors.cv) : errors[field]
    return code ? messages[code] : undefined
  }
  // A file input cannot be refilled: after a round trip the CV must be chosen again.
  const cvHint = state.status === "idle" ? labels.hints.cv : `${labels.hints.cv} ${labels.hints.cv_again}`

  return (
    <form
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-6"
      aria-describedby="apply-form-note"
    >
      <p id="apply-form-note" className="text-muted-ink">
        {common.form_note}
      </p>

      {state.status === "invalid" && (
        <ErrorSummary
          summaryRef={summaryRef}
          common={common}
          items={APPLICATION_FIELDS.filter((field) => errors[field]).map((field) => ({
            field,
            label: labels.fields[field],
            error: errorText(field) ?? "",
          }))}
        />
      )}
      {state.status === "failed" && (
        <Notice summaryRef={summaryRef} title={common.failed_title}>
          {fallbackEmail && <FallbackEmail common={common} email={fallbackEmail} />}
        </Notice>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          name="name"
          label={labels.fields.name}
          required
          requiredLabel={common.required}
          error={errorText("name")}
        >
          {(control) => (
            <input
              {...control}
              type="text"
              autoComplete="name"
              maxLength={ENGAGE_LIMITS.name.max}
              defaultValue={values.name}
              className={fieldControlClass}
            />
          )}
        </FormField>

        <FormField
          name="email"
          label={labels.fields.email}
          required
          requiredLabel={common.required}
          error={errorText("email")}
        >
          {(control) => (
            <input
              {...control}
              type="email"
              autoComplete="email"
              inputMode="email"
              spellCheck={false}
              maxLength={ENGAGE_LIMITS.email.max}
              defaultValue={values.email}
              className={fieldControlClass}
            />
          )}
        </FormField>
      </div>

      <FormField
        name="phone"
        label={labels.fields.phone}
        requiredLabel={common.required}
        hint={labels.hints.phone}
        error={errorText("phone")}
        className="sm:max-w-[calc(50%-0.75rem)]"
      >
        {(control) => (
          <input
            {...control}
            type="tel"
            autoComplete="tel"
            maxLength={ENGAGE_LIMITS.phone.max}
            defaultValue={values.phone}
            className={fieldControlClass}
          />
        )}
      </FormField>

      <FormField
        name="message"
        label={labels.fields.message}
        required
        requiredLabel={common.required}
        hint={labels.hints.cover}
        error={errorText("message")}
      >
        {(control) => (
          <textarea
            {...control}
            rows={8}
            maxLength={ENGAGE_LIMITS.message.max}
            defaultValue={values.message}
            className={`${fieldControlClass} resize-y`}
          />
        )}
      </FormField>

      <FormField
        name="cv"
        label={labels.fields.cv}
        required
        requiredLabel={common.required}
        hint={cvHint}
        error={errorText("cv")}
      >
        {(control) => (
          <input
            {...control}
            ref={cvRef}
            type="file"
            accept={CV_ACCEPT}
            onChange={checkCv}
            className={`${fieldControlClass} file:mr-4 file:rounded file:border-0 file:bg-mist file:px-3 file:py-1.5 file:font-semibold file:text-ink`}
          />
        )}
      </FormField>

      <div className="flex flex-col gap-2">
        {errorText("consent") && (
          <p id="field-consent-error" className="text-sm font-semibold text-heart-ink">
            {errorText("consent")}
          </p>
        )}
        <label htmlFor="field-consent" className="flex cursor-pointer items-start gap-3 text-ink">
          <input
            id="field-consent"
            type="checkbox"
            name="consent"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "field-consent-error" : undefined}
            className="mt-1 size-5 shrink-0 accent-brand"
          />
          <span>
            {labels.consent}{" "}
            <span aria-hidden="true" className="text-heart-ink">
              *
            </span>
            <span className="sr-only">{common.required}</span>
          </span>
        </label>
      </div>

      <input type="hidden" name={OPPORTUNITY_FIELD} value={slug} />
      <HiddenFields locale={locale} common={common} />

      <p className="text-sm text-muted-ink">{labels.apply_privacy}</p>

      <div>
        <Button type="submit" size="lg" disabled={pending} aria-disabled={pending}>
          {pending ? common.sending : labels.apply_submit}
        </Button>
      </div>
    </form>
  )
}
