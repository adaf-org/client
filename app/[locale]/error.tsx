"use client" // Error boundaries must be Client Components

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { TypographyH1, TypographyP } from "@/components/ui/typography"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import { getErrorMessages } from "@/lib/error-messages"
import { getLocaleFromPathname } from "@/lib/utils"

export default function Error({
  error,
  retry,
}: Readonly<{
  error: unknown
  retry: () => void
}>) {
  const t = getErrorMessages(getLocaleFromPathname(usePathname() ?? "/"))

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="max-w-md mx-auto">
        <TypographyH1 className="text-2xl font-semibold mb-4">{t.errorTitle}</TypographyH1>
        <TypographyP className="text-muted-foreground mb-8">{t.errorBody}</TypographyP>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={() => retry()}>{t.retry}</Button>
          <Button variant="outline" asChild>
            <LocalizedLink href="/">{t.home}</LocalizedLink>
          </Button>
        </div>
      </div>
    </div>
  )
}
