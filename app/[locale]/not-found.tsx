"use client"

import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { TypographyH1, TypographyP } from "@/components/ui/typography"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import { getErrorMessages } from "@/lib/error-messages"
import { getLocaleFromPathname } from "@/lib/utils"

export default function NotFound() {
  const t = getErrorMessages(getLocaleFromPathname(usePathname() ?? "/"))

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="max-w-md mx-auto">
        <p className="text-6xl font-bold text-muted-foreground mb-4" aria-hidden="true">
          404
        </p>
        <TypographyH1 className="text-2xl font-semibold mb-4">{t.notFoundTitle}</TypographyH1>
        <TypographyP className="text-muted-foreground mb-8">{t.notFoundBody}</TypographyP>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <LocalizedLink href="/">{t.home}</LocalizedLink>
          </Button>
          <Button variant="outline" asChild>
            <LocalizedLink href="/blog">{t.news}</LocalizedLink>
          </Button>
        </div>
      </div>
    </div>
  )
}
