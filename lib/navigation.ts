import type { RouteKey } from "@/lib/routes"

/**
 * Main menu, in order. Labels come from dictionaries/<locale>.json
 * (navigation.<key>). A page appears here once it exists; modules that are
 * still hidden (see the plan's feature flags) are simply not listed.
 */
export const PRIMARY_NAV = ["about", "projects", "impact", "partners", "news", "contact"] as const satisfies readonly RouteKey[]

export type PrimaryNavKey = (typeof PRIMARY_NAV)[number]
