import Link from "next/link"
import type { Locale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { cn } from "@/lib/utils"

interface PrivacyNoteProps {
  locale: Locale
  /** What ADAF does with the form's data and how long it keeps it. */
  text: string
  linkLabel: string
  className?: string
}

/** Notice under a form: use and retention of the data, then a link to the privacy policy. */
export function PrivacyNote({ locale, text, linkLabel, className }: Readonly<PrivacyNoteProps>) {
  return (
    <p className={cn("text-sm text-muted-ink", className)}>
      {text}{" "}
      <Link
        href={href(locale, "privacy")}
        className="font-semibold text-heart-ink underline underline-offset-4 hover:text-brand"
      >
        {linkLabel}
      </Link>
    </p>
  )
}
