"use client"

import Link from "next/link"
import { Globe } from "lucide-react"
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
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-heart-ink/10 px-4 text-sm font-semibold text-heart-ink no-underline transition-colors hover:bg-heart-ink hover:text-white"
            >
              <Globe aria-hidden="true" className="size-4 shrink-0" />
              {labels[other]?.short ?? localeInfo[other].nativeName}
            </Link>
          </li>
        ))}
    </ul>
  )
}
