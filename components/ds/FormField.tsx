import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Text inputs, selects and text areas share this look (borders meet the 3:1 contrast rule). */
export const fieldControlClass =
  "block w-full rounded-md border border-muted-ink bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-muted-ink " +
  "focus-visible:border-indigo-700 aria-invalid:border-2 aria-invalid:border-heart-ink"

export interface FieldControlProps {
  id: string
  name: string
  required?: boolean
  "aria-invalid"?: true
  "aria-describedby"?: string
}

interface FormFieldProps {
  name: string
  label: string
  required?: boolean
  /** Shown after the label of a required field, e.g. "(obligatoire)". */
  requiredLabel: string
  hint?: string
  error?: string
  className?: string
  /** Renders the control with the ids and ARIA attributes wired to the label, hint and error. */
  children: (control: FieldControlProps) => ReactNode
}

/** Label, optional hint, control and error message, linked for screen readers. */
export function FormField({ name, label, required, requiredLabel, hint, error, className, children }: Readonly<FormFieldProps>) {
  const id = `field-${name}`
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="font-semibold text-ink">
        {label}
        {required && (
          <>
            {" "}
            <span aria-hidden="true" className="text-heart-ink">*</span>
            <span className="sr-only">{requiredLabel}</span>
          </>
        )}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-muted-ink">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-sm font-semibold text-heart-ink">
          {error}
        </p>
      )}
      {children({
        id,
        name,
        required,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
      })}
    </div>
  )
}
