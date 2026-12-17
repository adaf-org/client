"use client"

import { useActionState, useEffect, useState } from "react"
import { sendEngageForm, type EngageFormState } from "@/actions/engage"
import { FormField, fieldControlClass } from "@/components/ds/FormField"
import { PrivacyNote } from "@/components/ds/PrivacyNote"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import {
  AVAILABILITIES,
  CONTRIBUTIONS,
  ENGAGE_DOCUMENTS,
  ENGAGE_FIELDS,
  ENGAGE_KINDS,
  ENGAGE_LIMITS,
  ORGANIZATION_TYPES,
  SKILLS,
  WORK_MODES,
  kindAnchor,
  type EngageField,
  type EngageKind,
} from "@/lib/schemas/engage-fields"
import { cn } from "@/lib/utils"
import {
  ChoiceGroup,
  ErrorSummary,
  FallbackEmail,
  FieldGroup,
  FileField,
  FilesNote,
  HiddenFields,
  Notice,
  SentPanel,
  errorMessages,
  listOf,
  useDocumentCheck,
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

/** Both kinds' documents; only the chosen kind's file is kept (see clearOtherKind). */
const ALL_DOCUMENTS = [...ENGAGE_DOCUMENTS.partnership, ...ENGAGE_DOCUMENTS.volunteering]

const isKind = (value: string | undefined): value is EngageKind =>
  (ENGAGE_KINDS as readonly string[]).includes(value ?? "")

/**
 * Partnership proposal or volunteering offer, e-mailed to ADAF. The parts of
 * the chosen kind are shown by CSS (globals.css, [data-kind-form]), so the
 * form also works without JavaScript; with it, hints follow the kind and a
 * file chosen for the other kind is dropped.
 */
export function EngageForm({ locale, labels, common, fallbackEmail, pageHref }: Readonly<EngageFormProps>) {
  const [state, formAction, pending] = useActionState(sendEngageForm, initialState)
  const { summaryRef, sentRef } = useOutcomeFocus(state.status)
  const { formRef, problems: fileProblems, total: filesTotal, check: checkFiles, onSubmit } = useDocumentCheck(ALL_DOCUMENTS)

  const values = state.status === "invalid" || state.status === "failed" ? state.values : {}
  const errors = state.status === "invalid" ? state.fieldErrors : {}
  const [kind, setKind] = useState<EngageKind | null>(isKind(values.kind) ? values.kind : null)

  const chooseKind = (next: EngageKind) => {
    setKind(next)
    // A file picked for the other kind would be sent for nothing.
    const form = formRef.current
    for (const { doc } of ENGAGE_DOCUMENTS[next === "partnership" ? "volunteering" : "partnership"]) {
      const input = form?.elements.namedItem(doc)
      if (input instanceof HTMLInputElement) input.value = ""
    }
    checkFiles()
  }

  // Arriving from a "ways" link (#write-partnership) picks that kind.
  useEffect(() => {
    const pickFromHash = () => {
      const match = ENGAGE_KINDS.find((item) => window.location.hash === `#${kindAnchor(item)}`)
      const radio = match && document.querySelector<HTMLInputElement>(`input[name="kind"][value="${match}"]`)
      if (!match || !radio) return
      radio.checked = true
      setKind(match)
    }
    pickFromHash()
    window.addEventListener("hashchange", pickFromHash)
    return () => window.removeEventListener("hashchange", pickFromHash)
  }, [])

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

  const messages = errorMessages(common, labels)
  const errorText = (field: EngageField) => {
    const code = field === "profile" || field === "cv" ? (fileProblems[field] ?? errors[field]) : errors[field]
    return code ? messages[code] : undefined
  }
  const labelOf = (field: EngageField) =>
    field === "profile" || field === "cv" ? labels.documents[field].label : labels.fields[field]
  const options = <T extends string>(list: readonly T[], names: Record<T, string>) =>
    list.map((value) => ({ value, label: names[value] }))
  const messageHint = kind ? labels.hints[`message_${kind}`] : labels.hints.message

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      data-kind-form=""
      className="flex flex-col gap-10"
      aria-describedby="engage-form-note"
    >
      <p id="engage-form-note" className="text-muted-ink">
        {common.form_note}
      </p>

      {state.status === "invalid" && (
        <ErrorSummary
          summaryRef={summaryRef}
          common={common}
          items={ENGAGE_FIELDS.filter((field) => errors[field]).map((field) => ({
            field,
            label: labelOf(field),
            error: errorText(field) ?? "",
          }))}
        />
      )}
      {state.status === "failed" && (
        <Notice summaryRef={summaryRef} title={common.failed_title}>
          {fallbackEmail && <FallbackEmail common={common} email={fallbackEmail} />}
        </Notice>
      )}

      <fieldset aria-describedby={errors.kind ? "field-kind-error" : undefined} className="flex flex-col gap-3">
        <legend className="float-left w-full text-xl font-semibold text-ink">
          {labels.kind_legend}{" "}
          <span aria-hidden="true" className="text-heart-ink">
            *
          </span>
          <span className="sr-only">{common.required}</span>
        </legend>
        {errors.kind && (
          <p id="field-kind-error" className="text-sm font-semibold text-heart-ink">
            {errorText("kind")}
          </p>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          {ENGAGE_KINDS.map((item, index) => (
            <label
              key={item}
              id={kindAnchor(item)}
              className={cn(
                "flex cursor-pointer scroll-mt-32 items-start gap-3 rounded-md border bg-white px-4 py-4 text-ink transition-shadow",
                "has-[:checked]:border-brand has-[:checked]:shadow-[inset_0_0_0_1px_var(--brand)]",
                "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink",
                errors.kind ? "border-2 border-heart-ink" : "border-muted-ink",
              )}
            >
              <input
                type="radio"
                name="kind"
                value={item}
                id={index === 0 ? "field-kind" : undefined}
                defaultChecked={values.kind === item}
                onChange={() => chooseKind(item)}
                required
                className="mt-0.5 size-5 shrink-0 accent-brand focus-visible:outline-none"
              />
              <span>
                <span className="block font-semibold">{labels.kinds[item].label}</span>
                <span className="block text-sm text-muted-ink">{labels.kinds[item].note}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <FieldGroup legend={labels.groups.you}>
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
      </FieldGroup>

      <FieldGroup legend={labels.groups.organization} data-kind-part="partnership">
        <div className="grid gap-6 sm:grid-cols-2">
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
          <FormField
            name="org_type"
            label={labels.fields.org_type}
            required
            requiredLabel={common.required}
            error={errorText("org_type")}
          >
            {(control) => (
              <select {...control} defaultValue={values.org_type ?? ""} className={`${fieldControlClass} min-h-12`}>
                <option value="" disabled>
                  {labels.choose}
                </option>
                {ORGANIZATION_TYPES.map((value) => (
                  <option key={value} value={value}>
                    {labels.options.org_type[value]}
                  </option>
                ))}
              </select>
            )}
          </FormField>
          <FormField
            name="role"
            label={labels.fields.role}
            requiredLabel={common.required}
            hint={labels.hints.role}
            error={errorText("role")}
          >
            {(control) => (
              <input
                {...control}
                type="text"
                autoComplete="organization-title"
                maxLength={ENGAGE_LIMITS.role.max}
                defaultValue={values.role}
                className={fieldControlClass}
              />
            )}
          </FormField>
          <FormField
            name="org_website"
            label={labels.fields.org_website}
            requiredLabel={common.required}
            hint={labels.hints.org_website}
            error={errorText("org_website")}
          >
            {(control) => (
              <input
                {...control}
                type="text"
                inputMode="url"
                autoComplete="url"
                spellCheck={false}
                maxLength={ENGAGE_LIMITS.org_website.max}
                defaultValue={values.org_website}
                className={fieldControlClass}
              />
            )}
          </FormField>
        </div>
        <ChoiceGroup
          name="contribution"
          type="checkbox"
          legend={labels.fields.contribution}
          options={options(CONTRIBUTIONS, labels.options.contribution)}
          checked={listOf(values.contribution)}
          requiredLabel={common.required}
          hint={labels.hints.contribution}
          error={errorText("contribution")}
        />
      </FieldGroup>

      <FieldGroup legend={labels.groups.volunteering} data-kind-part="volunteering">
        <ChoiceGroup
          name="skills"
          type="checkbox"
          legend={labels.fields.skills}
          options={options(SKILLS, labels.options.skills)}
          checked={listOf(values.skills)}
          required
          requiredLabel={common.required}
          hint={labels.hints.skills}
          error={errorText("skills")}
        />
        <div className="grid gap-6 sm:grid-cols-2">
          <FormField
            name="availability"
            label={labels.fields.availability}
            required
            requiredLabel={common.required}
            error={errorText("availability")}
          >
            {(control) => (
              <select {...control} defaultValue={values.availability ?? ""} className={`${fieldControlClass} min-h-12`}>
                <option value="" disabled>
                  {labels.choose}
                </option>
                {AVAILABILITIES.map((value) => (
                  <option key={value} value={value}>
                    {labels.options.availability[value]}
                  </option>
                ))}
              </select>
            )}
          </FormField>
          <ChoiceGroup
            name="mode"
            type="radio"
            legend={labels.fields.mode}
            options={options(WORK_MODES, labels.options.mode)}
            checked={listOf(values.mode)}
            required
            requiredLabel={common.required}
            error={errorText("mode")}
            columns={1}
          />
        </div>
      </FieldGroup>

      <FieldGroup legend={labels.groups.message}>
        <FormField
          name="message"
          label={labels.fields.message}
          required
          requiredLabel={common.required}
          hint={messageHint}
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

        {ENGAGE_KINDS.map((item) =>
          ENGAGE_DOCUMENTS[item].map((request) => (
            <div key={request.doc} data-kind-part={item}>
              <FileField
                request={request}
                labels={labels}
                requiredLabel={common.required}
                error={errorText(request.doc)}
                onChange={checkFiles}
              />
            </div>
          )),
        )}
        <div data-kind-part="any">
          <FilesNote labels={labels} locale={locale} total={filesTotal} again={state.status !== "idle"} />
        </div>
      </FieldGroup>

      <HiddenFields locale={locale} common={common} />

      <div className="flex flex-col gap-5 border-t border-line pt-8">
        <PrivacyNote locale={locale} text={labels.privacy} linkLabel={labels.privacy_link} className="max-w-[42rem]" />
        <div>
          <Button type="submit" size="lg" disabled={pending} aria-disabled={pending} className="w-full sm:w-auto">
            {pending ? common.sending : labels.submit}
          </Button>
        </div>
      </div>
    </form>
  )
}
