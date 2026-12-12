"use client"

import type { ReactNode } from "react"
import { usePathname } from "next/navigation"
import { NO_CTA_ROUTES } from "@/lib/cta-photos"
import { routeKeyForSegment } from "@/lib/routes"

/**
 * Hides its children on the pages that already hold a form, Contact and
 * S'engager, where a "Contact us" call to action would point back to them.
 */
export function HideOnContact({ children }: Readonly<{ children: ReactNode }>) {
  const key = routeKeyForSegment(usePathname().split("/").filter(Boolean)[1])
  return key && (NO_CTA_ROUTES as readonly string[]).includes(key) ? null : children
}
