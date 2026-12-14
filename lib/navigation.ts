import type { RouteKey } from "@/lib/routes"

/**
 * Every page of the main menu, in order. Labels come from
 * dictionaries/<locale>.json (menu.<key>). A page appears here once it
 * exists; modules that are still hidden (see the plan's feature flags) are
 * simply not listed. The footer lists these flat.
 */
export const PRIMARY_NAV = [
  "home",
  "about",
  "partners",
  "projects",
  "impact",
  "news",
  "engage",
  "contact",
] as const satisfies readonly RouteKey[]

export type PrimaryNavKey = (typeof PRIMARY_NAV)[number]

/** Dropdown names in the header; labels come from menu_groups.<group>. */
export type MenuGroupKey = "who" | "work"

export type MenuEntry = { key: PrimaryNavKey } | { group: MenuGroupKey; keys: readonly PrimaryNavKey[] }

/**
 * Header menu: the same pages as PRIMARY_NAV, with related ones gathered
 * into dropdowns so the bar stays short. tests/unit/navigation.test.ts
 * checks it lists every PRIMARY_NAV page exactly once, in the same order.
 */
export const HEADER_MENU: readonly MenuEntry[] = [
  { key: "home" },
  { group: "who", keys: ["about", "partners"] },
  { group: "work", keys: ["projects", "impact"] },
  { key: "news" },
  { key: "engage" },
  { key: "contact" },
]
