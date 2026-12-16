import Image from "next/image"
import Link from "next/link"
import { Heart } from "lucide-react"
import { Container } from "@/components/ds/Container"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { GLOBAL_IDS } from "@/lib/contants"
import { donatePageContent } from "@/lib/donate-content"
import { HEADER_MENU, type PrimaryNavKey } from "@/lib/navigation"
import { href } from "@/lib/routes"
import type { Header } from "@/types"
import { HeaderNav, type NavEntry, type NavItem } from "./HeaderNav"
import { LanguageLinks } from "./LanguageLinks"
import { MobileMenu } from "./MobileMenu"

interface SiteHeaderProps {
  header: Header
  locale: Locale
  dict: Dictionary
}

export function SiteHeader({ header, locale, dict }: Readonly<SiteHeaderProps>) {
  // Menu wording ("Nos Projets"…); breadcrumbs and the footer keep the short page names.
  const page = (key: PrimaryNavKey): NavItem => ({
    key,
    href: href(locale, key),
    label: dict.menu[key],
  })
  const items: NavEntry[] = HEADER_MENU.map((entry) =>
    "key" in entry
      ? page(entry.key)
      : { key: entry.group, label: dict.menu_groups[entry.group], items: entry.keys.map(page) },
  )
  const otherLanguage = { full: dict.a11y.other_language, short: dict.a11y.other_language_short }
  // Faire un don: a button in the bar from 640 px, the last menu entry below that.
  // Only while the page exists (lib/donate-content.ts: real details, or the preview in development).
  const donate: NavItem | null = donatePageContent()
    ? { key: "donate", href: href(locale, "donate"), label: dict.navigation.donate }
    : null

  return (
    <header
      id={GLOBAL_IDS.HEADER}
      className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 has-[nav_button[aria-expanded=true]]:bg-white"
    >
      <Container className="flex h-[var(--navbar-height)] items-center gap-4 lg:gap-8">
        <Link href={href(locale, "home")} aria-label={dict.a11y.home_link} className="shrink-0 rounded-md">
          {header.logo?.url ? (
            <Image src={header.logo.url} alt="" width={53} height={49} className="h-12 w-auto" priority />
          ) : (
            <span className="text-2xl font-bold text-heart-ink">ADAF</span>
          )}
        </Link>

        {/* The full menu bar needs 1280 px beside the donate button; below that, the menu button. */}
        <HeaderNav items={items} label={dict.a11y.main_navigation} className="hidden xl:block" />

        <div className="ml-auto flex items-center gap-2">
          {/* Always in view from 640 px; on phones it is the menu's last entry. */}
          {donate && (
            <Button
              asChild
              className="donate-cta hidden rounded-full px-5 shadow-[0_6px_18px_-6px_rgb(193_18_31/0.7)] transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-6px_rgb(193_18_31/0.8)] focus-visible:-translate-y-0.5 sm:inline-flex"
            >
              <Link href={donate.href}>
                <Heart aria-hidden="true" className="donate-cta-heart size-4 fill-current" />
                {donate.label}
              </Link>
            </Button>
          )}
          <LanguageLinks locale={locale} labels={{ en: otherLanguage, fr: otherLanguage }} />
          <MobileMenu
            items={donate ? [...items, donate] : items}
            labels={{ open: dict.a11y.open_menu, close: dict.a11y.close_menu, title: dict.a11y.main_navigation }}
            className="xl:hidden"
          />
        </div>
      </Container>
    </header>
  )
}
