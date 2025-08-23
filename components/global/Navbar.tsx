"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { LanguageSwitcher } from "./LanguageSwitcher"
import type { Header, Language } from "@/types"
import Image from "next/image"
import { ThemeToggle } from "./ThemeToggle"

interface NavbarProps {
  header: Header
  languages: Language[]
  currentLocale: string
}

export function Navbar({ header, languages, currentLocale }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const getLocalizedHref = (href: string) => {
    if (href === "#") return href
    return `/${currentLocale}${href}`
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href={`/${currentLocale}`} className="flex items-center">
          <Image
            src={header.logo.url ?? "/placeholder.svg"}
            alt={header.logo.alt ?? "ADAF Logo"}
            width={30}
            height={30}
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            href={`/${currentLocale}/about`}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            About
          </Link>
          <Link
            href={`/${currentLocale}/partners`}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Partners
          </Link>
          <Link
            href={`/${currentLocale}/blog`}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Blog
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <LanguageSwitcher languages={languages} currentLocale={currentLocale} />
          <ThemeToggle />
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden items-center space-x-2">
          <LanguageSwitcher languages={languages} currentLocale={currentLocale} />
          <ThemeToggle />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-8">
                <Link
                  href={`/${currentLocale}/about`}
                  className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
                  onClick={() => setIsOpen(false)}
                >
                  About
                </Link>
                <Link
                  href={`/${currentLocale}/partners`}
                  className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
                  onClick={() => setIsOpen(false)}
                >
                  Partners
                </Link>
                <Link
                  href={`/${currentLocale}/blog`}
                  className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
                  onClick={() => setIsOpen(false)}
                >
                  Blog
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
