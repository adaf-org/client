"use client"

import { useState } from "react"
import { Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { NdopBand } from "@/components/ds/NdopBand"
import { HeaderNav, type NavEntry } from "./HeaderNav"

interface MobileMenuProps {
  items: NavEntry[]
  labels: { open: string; close: string; title: string }
  className?: string
}

export function MobileMenu({ items, labels, className }: Readonly<MobileMenuProps>) {
  const [open, setOpen] = useState(false)

  return (
    <div className={className}>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          aria-label={labels.open}
          className="inline-flex size-11 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-heart-ink"
        >
          <Menu className="size-5" aria-hidden="true" />
        </SheetTrigger>
        <SheetContent side="right" closeLabel={labels.close} className="w-[85vw] max-w-sm gap-0 p-0">
          <SheetTitle className="sr-only">{labels.title}</SheetTitle>
          <NdopBand tone="heart" className="mt-14" />
          <HeaderNav
            items={items}
            label={labels.title}
            layout="stack"
            className="px-4 py-6"
            onNavigate={() => setOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </div>
  )
}
