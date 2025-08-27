"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { LanguageSwitcher } from "./LanguageSwitcher"
import type { Header, Language, NavigationTab } from "@/types"
import Image from "next/image"
import { ThemeToggle } from "./ThemeToggle"

interface NavbarProps {
  header: Header
  languages: Language[]
  currentLocale: string
}

export function Navbar({ header, languages, currentLocale }: Readonly<NavbarProps>) {
  const [isOpen, setIsOpen] = useState(false)
  
  const getLocalizedHref = (href: string): string => {
    if (href === "#" || href === "/") return `/${currentLocale}`
    return href.startsWith("/") ? `/${currentLocale}${href}` : `/${currentLocale}/${href}`
  }

  const renderNavigationTabs = (tabs: NavigationTab[], isMobile = false) => {
    return tabs.map((tab) => (
      <Link
        key={tab.href}
        href={getLocalizedHref(tab.href)}
        className={`${
          isMobile
            ? "text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
            : "text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        }`}
        onClick={isMobile ? () => setIsOpen(false) : undefined}
      >
        {tab.label}
      </Link>
    ))
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href={`/${currentLocale}`} className="flex items-center">
          <Image
            src={header.logo.url ?? "/placeholder.svg"}
            alt={header.logo.alt ?? "ADAF Logo"}
            width={40}
            height={40}
            className="h-10 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {renderNavigationTabs(header.navigation_tabs)}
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
              <Button variant="ghost" size="icon" aria-label="Toggle navigation menu">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 mt-8 p-4 items-center justify-center h-full">
                {renderNavigationTabs(header.navigation_tabs, true)}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
