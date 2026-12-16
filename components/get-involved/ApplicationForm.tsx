"use client"

import { useActionState } from "react"
import { sendApplication, type ApplicationFormState } from "@/actions/engage"
import { FormField, fieldControlClass } from "@/components/ds/FormField"
import { PrivacyNote } from "@/components/ds/PrivacyNote"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import type { OpportunityKind } from "@/lib/opportunities"
import {
  APPLICATION_LIMITS,
  OPPORTUNITY_FIELD,
  applicationFields,
  type ApplicationField,
} from "@/lib/schemas/application-fields"
import { ENGAGE_LIMITS } from "@/lib/schemas/engage-fields"
import { DOCUMENT_KEYS, type DocumentKey, type DocumentRequest } from "@/lib/schemas/files"
import {
  ErrorSummary,
  FallbackEmail,
  FieldGroup,
  FileField,
  FilesNote,
  HiddenFields,
  Notice,
  SentPanel,
  errorMessages,
  useDocumentCheck,
  useOutcomeFocus,
} from "./FormParts"

interface ApplicationFormProps {
  locale: Locale
  /** The opportunity applied for. */
  slug: string
  kind: OpportunityKind
  /** What the offer asks for (lib/opportunities.ts → documentsFor). */
  documents: DocumentRequest[]
  labels: Dictionary["engage"]
  common: Dictionary["contact"]
  fallbackEmail?: string
}

const initialState: ApplicationFormState = { status: "idle" }

const isDocument = (field: string): field is DocumentKey => (DOCUMENT_KEYS as readonly string[]).includes(field)

/** Application with its documents, e-mailed to ADAF; the site keeps no copy. */
export function ApplicationForm({
  locale,
  slug,
  kind,
  documents,
  labels,
  common,
  fallbackEmail,
}: Readonly<ApplicationFormProps>) {
  const [state, formAction, pending] = useActionState(sendApplication, initialState)
  const { summaryRef, sentRef } = useOutcomeFocus(state.status)
  const { formRef, problems: fileProblems, total: filesTotal, check: checkFiles, onSubmit } = useDocumentCheck(documents)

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
    const code = isDocument(field) ? (fileProblems[field] ?? errors[field]) : errors[field]
    return code ? messages[code] : undefined
  }
  const labelOf = (field: ApplicationField) => (isDocument(field) ? labels.documents[field].label : labels.fields[field])

  const availableFrom = (
    <FormField
      name="available_from"
      label={labels.fields.available_from}
      requiredLabel={common.required}
      hint={labels.hints.available_from}
      error={errorText("available_from")}
      className="sm:max-w-[calc(50%-0.75rem)]"
    >
      {(control) => (
        <input {...control} type="date" defaultValue={values.available_from} className={`${fieldControlClass} min-h-12`} />
      )}
    </FormField>
  )

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-10"
      aria-describedby="apply-form-note"
    >
      <p id="apply-form-note" className="text-muted-ink">
        {common.form_note}
      </p>

      {state.status === "invalid" && (
        <ErrorSummary
          summaryRef={summaryRef}
          common={common}
          items={applicationFields(kind, documents)
            .filter((field) => errors[field])
            .map((field) => ({ field, label: labelOf(field), error: errorText(field) ?? "" }))}
        />
      )}
      {state.status === "failed" && (
        <Notice summaryRef={summaryRef} title={common.failed_title}>
          {fallbackEmail && <FallbackEmail common={common} email={fallbackEmail} />}
        </Notice>
      )}

      <FieldGroup
        legend={kind === "call" ? labels.groups.organization : labels.groups.you}
        className="border-t-0 pt-0"
      >
        {kind === "call" && (
          <FormField
            name="organization"
            label={labels.fields.organization}
            required
            requiredLabel={common.required}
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
        )}
        <div className="grid gap-6 sm:grid-cols-2">
          <FormField name="name" label={labels.fields.name} required requiredLabel={common.required} error={errorText("name")}>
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
          <FormField name="email" label={labels.fields.email} required requiredLabel={common.required} error={errorText("email")}>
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
          <FormField
            name="phone"
            label={labels.fields.phone}
            required
            requiredLabel={common.required}
            hint={labels.hints.phone_required}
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
            name="city"
            label={labels.fields.city}
            required
            requiredLabel={common.required}
            hint={labels.hints.city}
            error={errorText("city")}
          >
            {(control) => (
              <input
                {...control}
                type="text"
                autoComplete="address-level2"
                maxLength={ENGAGE_LIMITS.city.max}
                defaultValue={values.city}
                className={fieldControlClass}
              />
            )}
          </FormField>
        </div>
        {(kind === "job" || kind === "volunteer") && availableFrom}
      </FieldGroup>

      {kind === "internship" && (
        <FieldGroup legend={labels.groups.studies}>
          <FormField
            name="school"
            label={labels.fields.school}
            required
            requiredLabel={common.required}
            hint={labels.hints.school}
            error={errorText("school")}
          >
            {(control) => (
              <input
                {...control}
                type="text"
                maxLength={APPLICATION_LIMITS.school.max}
                defaultValue={values.school}
                className={fieldControlClass}
              />
            )}
          </FormField>
          {availableFrom}
        </FieldGroup>
      )}

      <FieldGroup legend={labels.groups.documents}>
        {documents.map((request) => (
          <FileField
            key={request.doc}
            request={request}
            labels={labels}
            requiredLabel={common.required}
            error={errorText(request.doc)}
            onChange={checkFiles}
          />
        ))}
        <FilesNote labels={labels} locale={locale} total={filesTotal} again={state.status !== "idle"} />

        <FormField
          name="message"
          label={labels.fields.message}
          requiredLabel={common.required}
          hint={labels.hints.application_message}
          error={errorText("message")}
        >
          {(control) => (
            <textarea
              {...control}
              rows={4}
              maxLength={APPLICATION_LIMITS.message.max}
              defaultValue={values.message}
              className={`${fieldControlClass} resize-y`}
            />
          )}
        </FormField>
      </FieldGroup>

      <div className="flex flex-col gap-5 border-t border-line pt-8">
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

        <PrivacyNote locale={locale} text={labels.apply_privacy} linkLabel={labels.privacy_link} className="max-w-[42rem]" />
        <div>
          <Button type="submit" size="lg" disabled={pending} aria-disabled={pending}>
            {pending ? common.sending : labels.apply_submit}
          </Button>
        </div>
      </div>
    </form>
  )
}
