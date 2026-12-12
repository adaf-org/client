"use client"

import { useActionState } from "react"
import { sendEngageForm, type EngageFormState } from "@/actions/engage"
import { FormField, fieldControlClass } from "@/components/ds/FormField"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { ENGAGE_FIELDS, ENGAGE_KINDS, ENGAGE_LIMITS, type EngageField } from "@/lib/schemas/engage"
import { cn } from "@/lib/utils"
import {
  ErrorSummary,
  FallbackEmail,
  HiddenFields,
  Notice,
  SentPanel,
  errorMessages,
  useOutcomeFocus,
} from "./FormParts"

interface EngageFormProps {
  locale: Locale
  labels: Dictionary["engage"]
  common: Dictionary["contact"]
  fallbackEmail?: string
  /** The form's URL, to send another proposal (works without JavaScript). */
  pageHref: string
}

const initialState: EngageFormState = { status: "idle" }

/** Partnership proposal or volunteering offer, e-mailed to ADAF. */
export function EngageForm({ locale, labels, common, fallbackEmail, pageHref }: Readonly<EngageFormProps>) {
  const [state, formAction, pending] = useActionState(sendEngageForm, initialState)
  const { summaryRef, sentRef } = useOutcomeFocus(state.status)

  if (state.status === "sent") {
    return (
      <SentPanel
        sentRef={sentRef}
        title={labels.sent_title}
        body={labels.sent_body}
        again={{ href: pageHref, label: labels.send_another }}
      />
    )
  }

  const values = state.status === "invalid" || state.status === "failed" ? state.values : {}
  const errors = state.status === "invalid" ? state.fieldErrors : {}
  const messages = errorMessages(common, labels)
  const errorText = (field: EngageField) => {
    const code = errors[field]
    return code ? messages[code] : undefined
  }
  const kindError = errorText("kind")

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6" aria-describedby="engage-form-note">
      <p id="engage-form-note" className="text-muted-ink">
        {common.form_note}
      </p>

      {state.status === "invalid" && (
        <ErrorSummary
          summaryRef={summaryRef}
          common={common}
          items={ENGAGE_FIELDS.filter((field) => errors[field]).map((field) => ({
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

      <fieldset aria-describedby={kindError ? "field-kind-error" : undefined}>
        <legend className="mb-3 font-semibold text-ink">
          {labels.kind_legend}{" "}
          <span aria-hidden="true" className="text-heart-ink">
            *
          </span>
          <span className="sr-only">{common.required}</span>
        </legend>
        {kindError && (
          <p id="field-kind-error" className="mb-3 text-sm font-semibold text-heart-ink">
            {kindError}
          </p>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          {ENGAGE_KINDS.map((kind, index) => (
            <label
              key={kind}
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-3 rounded-md border bg-white px-4 py-3 font-semibold text-ink",
                "has-[:checked]:border-2 has-[:checked]:border-brand has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2",
                kindError ? "border-2 border-heart-ink" : "border-muted-ink",
              )}
            >
              <input
                type="radio"
                name="kind"
                value={kind}
                id={index === 0 ? "field-kind" : undefined}
                defaultChecked={values.kind === kind}
                required
                className="size-5 accent-brand focus-visible:outline-none"
              />
              {labels.kinds[kind]}
            </label>
          ))}
        </div>
      </fieldset>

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

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          name="phone"
          label={labels.fields.phone}
          requiredLabel={common.required}
          hint={labels.hints.phone}
          error={errorText("phone")}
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
          name="organization"
          label={labels.fields.organization}
          requiredLabel={common.required}
          hint={labels.hints.organization}
          error={errorText("organization")}
        >
          {(control) => (
            <input
              {...control}
              type="text"
              autoComplete="organization"
              maxLength={ENGAGE_LIMITS.organization.max}
              defaultValue={values.organization}
              className={fieldControlClass}
            />
          )}
        </FormField>
      </div>

      <FormField
        name="message"
        label={labels.fields.message}
        required
        requiredLabel={common.required}
        hint={labels.hints.message}
        error={errorText("message")}
      >
        {(control) => (
          <textarea
            {...control}
            rows={7}
            maxLength={ENGAGE_LIMITS.message.max}
            defaultValue={values.message}
            className={`${fieldControlClass} resize-y`}
          />
        )}
      </FormField>

      <HiddenFields locale={locale} common={common} />

      <p className="text-sm text-muted-ink">{labels.privacy}</p>

      <div>
        <Button type="submit" size="lg" disabled={pending} aria-disabled={pending}>
          {pending ? common.sending : labels.submit}
        </Button>
      </div>
    </form>
  )
}
