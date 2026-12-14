import Image from "next/image"
import Link from "next/link"
import { Container } from "@/components/ds/Container"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { GLOBAL_IDS } from "@/lib/contants"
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

        <HeaderNav items={items} label={dict.a11y.main_navigation} className="hidden md:block" />

        <div className="ml-auto flex items-center gap-2">
          <LanguageLinks locale={locale} labels={{ en: otherLanguage, fr: otherLanguage }} />
          <MobileMenu
            items={items}
            labels={{ open: dict.a11y.open_menu, close: dict.a11y.close_menu, title: dict.a11y.main_navigation }}
            className="md:hidden"
          />
        </div>
      </Container>
    </header>
  )
}
