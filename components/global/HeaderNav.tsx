"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export interface NavItem {
  key: string
  href: string
  label: string
}

interface HeaderNavProps {
  items: NavItem[]
  label: string
  layout?: "bar" | "stack"
  className?: string
  onNavigate?: () => void
}

/** Main menu links; the current section gets aria-current and a heart-red mark. */
export function HeaderNav({ items, label, layout = "bar", className, onNavigate }: Readonly<HeaderNavProps>) {
  const pathname = usePathname() ?? ""

  return (
    <nav aria-label={label} className={className}>
      <ul className={cn(layout === "bar" ? "flex items-center gap-5 xl:gap-7" : "flex flex-col gap-1")}>
        {items.map((item) => {
          // Home ("/fr") prefixes every page, so it only counts as current on an exact match.
          const current =
            pathname === item.href || (item.key !== "home" && pathname.startsWith(`${item.href}/`))
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                onClick={onNavigate}
                className={cn(
                  "font-semibold text-ink no-underline transition-colors hover:text-heart-ink",
                  layout === "bar"
                    ? "relative inline-block whitespace-nowrap py-2 after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:rounded-full after:bg-heart after:opacity-0"
                    : "block rounded-md px-3 py-3 text-xl",
                  current && (layout === "bar" ? "text-heart-ink after:opacity-100" : "bg-mist text-heart-ink"),
                )}
              >
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
