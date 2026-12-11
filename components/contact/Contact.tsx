import type { ReactNode } from "react"
import { Mail, MapPin, Phone, Share2 } from "lucide-react"
import { PageHeader } from "@/components/ds/PageHeader"
import { Section } from "@/components/ds/Section"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { cn, isUsableProfileUrl, mapSearchUrl, splitContacts } from "@/lib/utils"
import type { Footer } from "@/types"
import { ContactForm } from "./ContactForm"

interface ContactProps {
  /** ADAF's contact details, edited in the CMS (global → footer). */
  footer: Footer
  dict: Dictionary
  locale: Locale
  /** False until messages have somewhere to go (see lib/contact-delivery.ts). */
  formEnabled: boolean
}

const linkClass = "font-semibold text-indigo-700 underline decoration-indigo-700/40 underline-offset-4 hover:text-heart-ink hover:decoration-current"

function DetailBlock({ icon, title, children }: Readonly<{ icon: ReactNode; title: string; children: ReactNode }>) {
  return (
    <div className="flex gap-4 border-t border-line pt-6">
      <span aria-hidden="true" className="mt-0.5 text-heart-ink [&_svg]:size-6">
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="text-lg">{title}</h3>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  )
}

export function Contact({ footer, dict, locale, formEnabled }: Readonly<ContactProps>) {
  const labels = dict.contact
  const phones = splitContacts(footer.contact_phone)
  const emails = splitContacts(footer.contact_email)
  const socialLinks = footer.social_links.filter((social) => isUsableProfileUrl(social.url))
  const address = footer.contact_address?.trim()

  return (
    <>
      <PageHeader
        title={labels.title}
        intro={labels.intro}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.contact }]}
      />

      <Section>
        <div className={cn("grid gap-14", formEnabled && "lg:grid-cols-12 lg:gap-16")}>
          <div className={cn(formEnabled && "lg:col-span-5")}>
            <h2 className="text-3xl md:text-4xl">{labels.details_title}</h2>
            <div className={cn("mt-8 grid gap-8", !formEnabled && "sm:grid-cols-2 lg:grid-cols-3")}>
              {address && (
                <DetailBlock icon={<MapPin />} title={labels.address}>
                  <address className="not-italic">{address}</address>
                  <a
                    href={mapSearchUrl(address)}
                    className={cn(linkClass, "mt-3 inline-block")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {labels.open_map}
                    <span className="sr-only"> ({labels.new_tab})</span>
                  </a>
                </DetailBlock>
              )}

              {phones.length > 0 && (
                <DetailBlock icon={<Phone />} title={labels.phone}>
                  <ul className="space-y-1">
                    {phones.map((phone) => (
                      <li key={phone}>
                        <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={cn(linkClass, "whitespace-nowrap")}>
                          {phone}
                        </a>
                      </li>
                    ))}
                  </ul>
                </DetailBlock>
              )}

              {emails.length > 0 && (
                <DetailBlock icon={<Mail />} title={labels.email}>
                  <ul className="space-y-1">
                    {emails.map((email) => (
                      <li key={email}>
                        <a href={`mailto:${email}`} className={cn(linkClass, "break-all")}>
                          {email}
                        </a>
                      </li>
                    ))}
                  </ul>
                </DetailBlock>
              )}

              {socialLinks.length > 0 && (
                <DetailBlock icon={<Share2 />} title={labels.follow}>
                  <ul className="space-y-1">
                    {socialLinks.map((social) => (
                      <li key={social.platform}>
                        <a href={social.url} className={linkClass} target="_blank" rel="noopener noreferrer">
                          {social.platform}
                          <span className="sr-only"> ({labels.new_tab})</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </DetailBlock>
              )}
            </div>
          </div>

          {formEnabled && (
            <div className="rounded-lg bg-mist p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <h2 className="text-3xl md:text-4xl">{labels.form_title}</h2>
              <div className="mt-6">
                <ContactForm
                  locale={locale}
                  labels={labels}
                  fallbackEmail={emails[0]}
                  pageHref={href(locale, "contact")}
                />
              </div>
            </div>
          )}
        </div>
      </Section>
    </>
  )
}
