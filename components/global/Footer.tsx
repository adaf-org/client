import Link from "next/link"
import { Container } from "@/components/ds/Container"
import { NdopBand } from "@/components/ds/NdopBand"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { GLOBAL_IDS } from "@/lib/contants"
import { donatePageContent } from "@/lib/donate-content"
import { PRIMARY_NAV } from "@/lib/navigation"
import { LEGAL, publishedLegalKeys } from "@/lib/legal-content"
import { ROUTES, href } from "@/lib/routes"
import { socialLinks } from "@/lib/contact-content"
import { cn, splitContacts } from "@/lib/utils"
import { SocialIcon } from "./SocialIcon"
import type { Footer as FooterType } from "@/types"
import { typeset } from "@/lib/typography"
import { HideOnContact } from "./HideOnContact"
import { CTASection } from "./CTASection"
import { LocalizedLink } from "./LocalizedLink"

interface FooterProps {
  footer: FooterType
  dict: Dictionary
  locale: Locale
}

const linkClass =
  "text-white no-underline decoration-white/50 underline-offset-4 hover:underline focus-visible:underline"

function FooterHeading({ children }: Readonly<{ children: React.ReactNode }>) {
  return <h2 className="mb-4 text-base font-bold text-white">{children}</h2>
}

export function Footer({ footer, dict, locale }: Readonly<FooterProps>) {
  const socials = socialLinks(footer.social_links)
  // The legal pages live in code (lib/legal-content.ts); the CMS quick_links still point to "#".
  const legalLinks = publishedLegalKeys().map((key) => ({ label: LEGAL[locale][key].title, href: `/${ROUTES[key].folder}` }))
  const phones = splitContacts(footer.contact_phone)
  const emails = splitContacts(footer.contact_email)
  // Faire un don appears once its page exists (lib/donate-content.ts).
  const siteLinks = [...PRIMARY_NAV, ...(donatePageContent() ? (["donate"] as const) : [])].map((key) => ({
    key,
    href: href(locale, key),
    label: dict.navigation[key],
  }))

  return (
    <>
      {/* Its "Contact us" button would point to the page itself on the Contact page. */}
      {footer.cta && (
        <HideOnContact>
          <CTASection cta={footer.cta} />
        </HideOnContact>
      )}

      <footer id={GLOBAL_IDS.FOOTER} className="surface-dark bg-brand-deep text-brand-200">
        <NdopBand tone="white" className="opacity-70" />

        <Container className="grid gap-12 py-14 md:grid-cols-12">
          <div className="md:col-span-12 lg:col-span-4">
            <p className="text-3xl font-bold text-white">{footer.title || "ADAF"}</p>
            <p className="mt-2 font-italic text-lg text-white">{dict.footer.motto}</p>
            {footer.description && <p className="mt-5 max-w-md">{typeset(footer.description)}</p>}
          </div>

          <nav aria-label={dict.a11y.footer_navigation} className="md:col-span-5 lg:col-span-3">
            <FooterHeading>{dict.footer.navigate}</FooterHeading>
            {/* Two columns, filled top to bottom: the first half of the menu, then the rest. */}
            <ul className="columns-2 gap-x-8">
              {siteLinks.map((link) => (
                <li key={link.key} className="mb-2 break-inside-avoid whitespace-nowrap">
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4 lg:col-span-3">
            <FooterHeading>{dict.footer.contact}</FooterHeading>
            <ul className="space-y-2">
              {phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={linkClass}>
                    {phone}
                  </a>
                </li>
              ))}
              {emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
                    {email}
                  </a>
                </li>
              ))}
            </ul>
            {footer.contact_address && (
              <address className="mt-4 not-italic">
                <span className="sr-only">{dict.footer.address}{locale === "fr" ? "\u00a0: " : ": "}</span>
                {footer.contact_address}
              </address>
            )}
          </div>

          {socials.length > 0 && (
            <div className="md:col-span-3 lg:col-span-2">
              <FooterHeading>{dict.footer.follow}</FooterHeading>
              <ul className="space-y-2">
                {socials.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      className={cn(linkClass, "inline-flex items-center gap-2")}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SocialIcon platform={social.platform} />
                      {social.platform}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>

        <div className="border-t border-white/15">
          <Container className="flex flex-col gap-4 py-6 text-sm">
            {legalLinks.length > 0 && (
              <ul aria-label={dict.footer.legal} className="flex flex-wrap gap-x-5 gap-y-2">
                {legalLinks.map((link) => (
                  <li key={link.label}>
                    <LocalizedLink href={link.href} className={linkClass}>
                      {link.label}
                    </LocalizedLink>
                  </li>
                ))}
              </ul>
            )}
            {/* Last line of the page. */}
            <p>
              © {new Date().getFullYear()} {footer.copyright_text}
            </p>
          </Container>
        </div>
      </footer>
    </>
  )
}
