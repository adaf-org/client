"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { localeInfo, locales, type Locale } from "@/lib/i18n"
import { localizePath } from "@/lib/routes"
import { cn } from "@/lib/utils"

interface LanguageLinksProps {
  locale: Locale
  /** Accessible name per target language, e.g. "Read this page in English". */
  labels: Partial<Record<Locale, { full: string; short: string }>>
  className?: string
}

/**
 * Links to the same page in the other language(s): /fr/a-propos ↔ /en/about.
 * Plain links (not a menu), each in its own language for screen readers.
 */
export function LanguageLinks({ locale, labels, className }: Readonly<LanguageLinksProps>) {
  const pathname = usePathname() ?? `/${locale}`

  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {locales
        .filter((other) => other !== locale)
        .map((other) => (
          <li key={other}>
            <Link
              href={localizePath(pathname, other)}
              hrefLang={localeInfo[other].hreflang}
              lang={other}
              aria-label={labels[other]?.full}
              className="inline-flex min-h-11 items-center rounded-md border border-line px-3 text-sm font-semibold text-ink no-underline transition-colors hover:border-heart-ink hover:text-heart-ink"
            >
              {/* On tablets the menu bar needs the room: the language code only (the aria-label keeps the full name). */}
              <span className="md:max-lg:hidden">{labels[other]?.short ?? localeInfo[other].nativeName}</span>
              <span className="hidden uppercase md:max-lg:inline">{other}</span>
            </Link>
          </li>
        ))}
    </ul>
  )
}
