import { ArrowUpRight, Mail, MapPin, Phone, Share2, type LucideIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { Breadcrumbs } from "@/components/ds/Breadcrumbs"
import { Container } from "@/components/ds/Container"
import { NdopBand } from "@/components/ds/NdopBand"
import { Section } from "@/components/ds/Section"
import { Button } from "@/components/ui/button"
import { ADAF_OFFICE_POSITION, CONTACT_PHOTO, FORM_PHOTO } from "@/lib/contact-content"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { cn, isUsableProfileUrl, mapSearchUrl, splitContacts } from "@/lib/utils"
import type { Footer } from "@/types"
import { ContactForm } from "./ContactForm"
import { OfficeMap } from "./OfficeMap"

interface ContactProps {
  /** ADAF's contact details, edited in the CMS (global → footer). */
  footer: Footer
  dict: Dictionary
  locale: Locale
  /** False until messages have somewhere to go (see lib/contact-delivery.ts). */
  formEnabled: boolean
}

const linkClass =
  "font-semibold text-heart-ink underline decoration-transparent underline-offset-4 transition-colors hover:text-brand hover:decoration-current"

/** One way to reach ADAF: an icon, a small label, then the detail itself. */
function Detail({ icon: Icon, label, children }: Readonly<{ icon: LucideIcon; label: string; children: ReactNode }>) {
  return (
    <div className="flex gap-5 py-7 first:pt-0 last:pb-0">
      <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mist text-heart-ink">
        <Icon className="size-5" strokeWidth={2} />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-semibold text-muted-ink">{label}</h3>
        <div className="mt-1.5">{children}</div>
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
      {/* The page opening sits on the photo of Yaoundé. */}
      <header>
        <div className="relative isolate overflow-hidden bg-ink">
          <Image
            src={CONTACT_PHOTO.src}
            alt={CONTACT_PHOTO.alt[locale]}
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover"
          />
          {/* Text straight on the photo, no overlay: a soft shadow keeps it legible. */}
          <Container className="surface-dark flex min-h-[26rem] flex-col justify-between gap-16 pt-8 pb-12 [text-shadow:0_1px_3px_rgb(0_0_0/0.8),0_2px_24px_rgb(0_0_0/0.6)] md:min-h-[32rem] md:pb-16">
            <Breadcrumbs
              tone="inverse"
              label={dict.a11y.breadcrumb}
              items={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.contact }]}
            />
            <div className="max-w-2xl">
              <h1 className="text-4xl leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
                {labels.title}
              </h1>
              <p className="mt-6 text-lg font-semibold text-white md:text-xl">{typeset(labels.intro)}</p>
            </div>
          </Container>
        </div>
        <NdopBand tone="heart" className="mt-12 md:mt-16" />
      </header>

      <Section id="details" title={labels.details_title} hideTitle>
        {/* One card: the ways to reach ADAF on the left, the office map filling the right. */}
        <div className="overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_40px_-12px_rgb(109_13_20/0.18)] ring-1 ring-line lg:grid lg:grid-cols-12">
          <div className="divide-y divide-line p-7 sm:p-10 lg:col-span-5 lg:p-12">
            {phones.length > 0 && (
              <Detail icon={Phone} label={labels.phone}>
                <ul className="space-y-1">
                  {phones.map((phone) => (
                    <li key={phone}>
                      <a
                        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                        className={cn(linkClass, "text-2xl whitespace-nowrap sm:text-3xl")}
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </Detail>
            )}

            {emails.length > 0 && (
              <Detail icon={Mail} label={labels.email}>
                <ul className="space-y-1">
                  {emails.map((email) => (
                    <li key={email}>
                      <a href={`mailto:${email}`} className={cn(linkClass, "text-xl break-all sm:text-2xl")}>
                        {email}
                      </a>
                    </li>
                  ))}
                </ul>
              </Detail>
            )}

            {address && (
              <Detail icon={MapPin} label={labels.address}>
                <address className="text-lg leading-relaxed not-italic">{address}</address>
                <Button asChild variant="outline" size="sm" className="mt-4">
                  <a href={mapSearchUrl(address)} target="_blank" rel="noopener noreferrer">
                    {labels.open_map}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                    <span className="sr-only"> ({labels.new_tab})</span>
                  </a>
                </Button>
              </Detail>
            )}

            {socialLinks.length > 0 && (
              <Detail icon={Share2} label={labels.follow}>
                <ul className="flex flex-wrap gap-x-5 gap-y-1">
                  {socialLinks.map((social) => (
                    <li key={social.platform}>
                      <a href={social.url} className={linkClass} target="_blank" rel="noopener noreferrer">
                        {social.platform}
                        <span className="sr-only"> ({labels.new_tab})</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Detail>
            )}
          </div>

          {address && (
            <div className="relative isolate z-0 h-80 border-t border-line sm:h-96 lg:col-span-7 lg:h-auto lg:min-h-[30rem] lg:border-t-0 lg:border-l">
              <div className="absolute inset-0">
                <OfficeMap
                  address={address}
                  position={ADAF_OFFICE_POSITION}
                  label={labels.office}
                  regionLabel={labels.map_label}
                />
              </div>
            </div>
          )}
        </div>
      </Section>

      {formEnabled && (
        <Section id="write" tone="mist" title={labels.form_title}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ContactForm
                locale={locale}
                labels={labels}
                fallbackEmail={emails[0]}
                pageHref={href(locale, "contact")}
              />
            </div>
            {/* Stretches to the form's height on wide screens; left out on small ones. */}
            <div className="relative hidden overflow-hidden rounded-lg lg:col-span-5 lg:block saver:lg:hidden">
              <Image src={FORM_PHOTO.src} alt="" fill sizes="(min-width: 1024px) 40vw, 0px" className="object-cover" />
            </div>
          </div>
        </Section>
      )}

      <Section id="muffa">
        <div className="grid gap-8 border-l-4 border-heart pl-6 md:grid-cols-12 md:items-center md:pl-10">
          <div className="md:col-span-8">
            <h2 className="text-3xl md:text-4xl">{labels.muffa_title}</h2>
            <p className="mt-4 max-w-2xl text-lg">{typeset(labels.muffa_body)}</p>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            <Button asChild size="lg">
              <Link href={`${href(locale, "projects", "muffa")}#agencies`}>{labels.muffa_link}</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
