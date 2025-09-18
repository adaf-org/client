import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { SUPPORTED_LOCALES, DEFAULT_LOCALE } from "@/lib/language-config"

function getLocale(request: NextRequest): string {
  const pathname = request.nextUrl.pathname
  const pathnameLocale = SUPPORTED_LOCALES.find(
    (locale: string) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (pathnameLocale) return pathnameLocale

  const acceptLanguage = request.headers.get("accept-language")
  if (acceptLanguage) {
    const preferredLocale = acceptLanguage
      .split(",")
      .map((lang) => lang.split(";")[0].trim())
      .find((lang) => SUPPORTED_LOCALES.includes(lang.split("-")[0]))

    if (preferredLocale) {
      return preferredLocale.split("-")[0]
    }
  }

  return DEFAULT_LOCALE
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return
  }

  const pathnameHasLocale = SUPPORTED_LOCALES.some(
    (locale: string) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (pathnameHasLocale) return

  const locale = getLocale(request)
  const newUrl = new URL(`/${locale}${pathname}`, request.url)
  
  return NextResponse.redirect(newUrl)
}

export const config = {
  matcher: [
    "/((?!_next|api|favicon.ico).*)",
  ],
}
