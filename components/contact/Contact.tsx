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
  "font-semibold text-heart-ink underline decoration-heart-ink/40 underline-offset-4 hover:text-brand hover:decoration-current"

/** One way to reach ADAF: a small label over the detail itself. */
function Detail({ label, children }: Readonly<{ label: string; children: ReactNode }>) {
  return (
    <div className="border-t border-line pt-5">
      <h3 className="text-base text-muted-ink">{label}</h3>
      <div className="mt-2">{children}</div>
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
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 lg:col-span-5">
            {phones.length > 0 && (
              <Detail label={labels.phone}>
                <ul className="space-y-1">
                  {phones.map((phone) => (
                    <li key={phone}>
                      <a
                        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                        className={cn(linkClass, "text-3xl whitespace-nowrap md:text-4xl")}
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </Detail>
            )}

            {emails.length > 0 && (
              <Detail label={labels.email}>
                <ul className="space-y-1">
                  {emails.map((email) => (
                    <li key={email}>
                      <a href={`mailto:${email}`} className={cn(linkClass, "text-2xl break-all md:text-3xl")}>
                        {email}
                      </a>
                    </li>
                  ))}
                </ul>
              </Detail>
            )}

            {address && (
              <Detail label={labels.address}>
                <address className="text-lg not-italic">{address}</address>
                <a
                  href={mapSearchUrl(address)}
                  className={cn(linkClass, "mt-3 inline-block")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {labels.open_map}
                  <span className="sr-only"> ({labels.new_tab})</span>
                </a>
              </Detail>
            )}

            {socialLinks.length > 0 && (
              <Detail label={labels.follow}>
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
            <div className="lg:col-span-7">
              <div className="relative isolate z-0 h-64 overflow-hidden rounded-lg ring-1 ring-line md:h-80">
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
            <div className="relative hidden overflow-hidden rounded-lg lg:col-span-5 lg:block">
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
