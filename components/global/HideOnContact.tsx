"use client"

import type { ReactNode } from "react"
import { usePathname } from "next/navigation"
import { NO_CTA_ROUTES } from "@/lib/cta-photos"
import { routeKeyForSegment } from "@/lib/routes"

/**
 * Hides its children on the pages listed in NO_CTA_ROUTES: Contact and
 * S'engager, where a "Contact us" call to action would point back to their
 * own form, and Faire un don, which ends on its own next steps.
 */
export function HideOnContact({ children }: Readonly<{ children: ReactNode }>) {
  const key = routeKeyForSegment(usePathname().split("/").filter(Boolean)[1])
  return key && (NO_CTA_ROUTES as readonly string[]).includes(key) ? null : children
}
