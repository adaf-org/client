"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export interface SectionNavItem {
  id: string
  label: string
}

/**
 * The page's sections as a bar that stays under the site header while the
 * page scrolls, the current section marked. Plain anchor links: without
 * JavaScript it still jumps to each section, only the marking is missing.
 */
export function SectionNav({ items, label, className }: Readonly<{ items: SectionNavItem[]; label: string; className?: string }>) {
  const [current, setCurrent] = useState<string | null>(null)

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null)
    if (sections.length === 0) return

    // The section crossing a line a third of the way down the screen is the current one.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) setCurrent(visible[0].target.id)
      },
      { rootMargin: "-33% 0px -66% 0px" },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [items])

  return (
    <nav
      aria-label={label}
      className={cn(
        "sticky top-[var(--navbar-height)] z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85",
        className,
      )}
    >
      <ul className="mx-auto flex max-w-[var(--container)] gap-1 overflow-x-auto px-2 [scrollbar-width:none] sm:px-5 [&::-webkit-scrollbar]:hidden">
        {items.map((item) => {
          const active = item.id === current
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "-mb-px flex min-h-12 items-center border-b-[3px] px-3 text-base font-semibold whitespace-nowrap no-underline",
                  active ? "border-heart text-ink" : "border-transparent text-muted-ink hover:text-ink",
                )}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
