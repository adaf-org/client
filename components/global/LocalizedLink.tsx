"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ComponentProps } from "react"
import { getLocaleFromPathname, localizeHref } from "@/lib/utils"

export interface LocalizedLinkProps extends ComponentProps<typeof Link> {
  localeOverride?: string
  preserveLocale?: boolean
}

export function LocalizedLink({ href, localeOverride, preserveLocale = true, ...rest }: Readonly<LocalizedLinkProps>) {
  const pathname = usePathname()
  const detectedLocale = getLocaleFromPathname(pathname)
  const locale = localeOverride ?? detectedLocale

  const finalHref: ComponentProps<typeof Link>["href"] =
    typeof href === "string" && preserveLocale
      ? localizeHref(href, locale)
      : href

  return <Link href={finalHref} {...rest} />
}
