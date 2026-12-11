"use client"

import type { ReactNode } from "react"
import { usePathname } from "next/navigation"
import { routeKeyForSegment } from "@/lib/routes"

/** Hides its children on the Contact page (e.g. a "Contact us" call to action). */
export function HideOnContact({ children }: Readonly<{ children: ReactNode }>) {
  const segment = usePathname().split("/").filter(Boolean)[1]
  return routeKeyForSegment(segment) === "contact" ? null : children
}
