"use client"

import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface NavItem {
  key: string
  href: string
  label: string
}

export interface NavGroup {
  key: string
  label: string
  items: NavItem[]
}

export type NavEntry = NavItem | NavGroup

const isGroup = (entry: NavEntry): entry is NavGroup => "items" in entry

interface HeaderNavProps {
  items: NavEntry[]
  label: string
  layout?: "bar" | "stack"
  className?: string
  onNavigate?: () => void
}

function isCurrent(pathname: string, item: NavItem) {
  // Home ("/fr") prefixes every page, so it only counts as current on an exact match.
  return pathname === item.href || (item.key !== "home" && pathname.startsWith(`${item.href}/`))
}

const barLink =
  "relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm font-semibold lg:text-base text-ink no-underline transition-colors hover:text-heart-ink after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:rounded-full after:bg-heart after:opacity-0"
const barCurrent = "text-heart-ink after:opacity-100"
const stackLink = "block rounded-md px-3 py-3 text-xl font-semibold text-ink no-underline transition-colors hover:text-heart-ink"
const stackCurrent = "bg-mist text-heart-ink"

/**
 * Main menu; the current section gets aria-current and a heart-red mark.
 * On the bar, groups open as dropdowns; in the stacked (mobile) layout they
 * show as a small heading over their links.
 */
export function HeaderNav({ items, label, layout = "bar", className, onNavigate }: Readonly<HeaderNavProps>) {
  const pathname = usePathname() ?? ""
  const bar = layout === "bar"

  const link = (item: NavItem, extra?: string) => {
    const current = isCurrent(pathname, item)
    return (
      <Link
        href={item.href}
        aria-current={current ? "page" : undefined}
        onClick={onNavigate}
        className={cn(bar ? barLink : stackLink, current && (bar ? barCurrent : stackCurrent), extra)}
      >
        {item.label}
      </Link>
    )
  }

  return (
    <nav aria-label={label} className={className}>
      <ul className={cn(bar ? "flex items-center gap-3 lg:gap-5 xl:gap-7" : "flex flex-col gap-1")}>
        {items.map((entry) => {
          if (!isGroup(entry)) return <li key={entry.key}>{link(entry)}</li>

          if (!bar) {
            return (
              <li key={entry.key} className="mt-2">
                <p className="px-3 pb-1 text-sm font-semibold uppercase tracking-wide text-ink/60">{entry.label}</p>
                <ul className="flex flex-col gap-1 border-l-2 border-line pl-2">
                  {entry.items.map((item) => (
                    <li key={item.key}>{link(item)}</li>
                  ))}
                </ul>
              </li>
            )
          }

          return (
            <NavDropdown
              key={entry.key}
              group={entry}
              pathname={pathname}
              renderLink={(item) =>
                link(
                  item,
                  "flex py-2 after:hidden",
                )
              }
            />
          )
        })}
      </ul>
    </nav>
  )
}

/** Left offset of a button from its header's edge. */
function indentOf(button: HTMLElement | null) {
  const header = button?.closest("header")
  return button && header ? button.getBoundingClientRect().left - header.getBoundingClientRect().left : 0
}

interface NavDropdownProps {
  group: NavGroup
  pathname: string
  renderLink: (item: NavItem) => ReactNode
}

/**
 * Disclosure dropdown: the header grows taller and the group's pages are listed
 * right under its name. Opens on click or mouse hover; Escape, a click outside
 * or tabbing away closes it.
 */
function NavDropdown({ group, pathname, renderLink }: Readonly<NavDropdownProps>) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLLIElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const openedByHover = useRef(false)
  const panelId = useId()
  // Distance from the header's left edge to the button, so the list lines up under the group's name.
  const [indent, setIndent] = useState(0)
  const current = group.items.some((item) => isCurrent(pathname, item))

  const measure = () => setIndent(indentOf(buttonRef.current))

  useEffect(() => {
    if (!open) return
    const onResize = () => setIndent(indentOf(buttonRef.current))
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("resize", onResize)
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return (
    <li
      ref={rootRef}
      // Full bar height, so the mouse goes straight from the button onto the panel below.
      className="flex h-[var(--navbar-height)] items-center"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return
        openedByHover.current = !open
        measure()
        setOpen(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return
        openedByHover.current = false
        setOpen(false)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          // The hover already opened it: a mouse click right after must not close it again.
          if (openedByHover.current) {
            openedByHover.current = false
            return
          }
          measure()
          setOpen((value) => !value)
        }}
        className={cn(barLink, "cursor-pointer bg-transparent", current && barCurrent)}
      >
        {group.label}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-4 transition-transform motion-reduce:transition-none", open && "rotate-180")}
        />
      </button>
      {/*
        Anchored to the sticky header (the nearest positioned box), so the white bar
        itself grows downward. It stays rendered while closed so it can slide;
        "invisible" keeps it out of the tab order and away from screen readers.
      */}
      <div
        id={panelId}
        className={cn(
          "absolute inset-x-0 top-full z-50 grid border-line bg-white transition-[grid-template-rows,visibility] duration-200 ease-out motion-reduce:transition-none",
          open ? "visible grid-rows-[1fr] border-b shadow-md" : "invisible grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          {/* Closes once a link is chosen. */}
          <ul className="flex flex-col pb-4" style={{ paddingLeft: indent }} onClick={() => setOpen(false)}>
            {group.items.map((item) => (
              <li key={item.key}>{renderLink(item)}</li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  )
}
