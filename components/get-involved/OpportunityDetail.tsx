import Link from "next/link"
import { PageHeader } from "@/components/ds/PageHeader"
import { Section } from "@/components/ds/Section"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { formatDay, isOpen, type Opportunity } from "@/lib/opportunities"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { ApplicationForm } from "./ApplicationForm"

interface OpportunityDetailProps {
  opportunity: Opportunity
  dict: Dictionary
  locale: Locale
  /** False until messages have somewhere to go (see lib/mailer.ts). */
  formEnabled: boolean
  fallbackEmail?: string
  /** schema.org JobPosting, for an open job, internship or volunteering role. */
  jsonLd: Record<string, unknown> | null
}

const linkClass = "font-semibold text-heart-ink underline underline-offset-4 hover:text-brand"

/** One offer: what it is, until when, and how to apply. A closed offer keeps its page, without the form. */
export function OpportunityDetail({
  opportunity,
  dict,
  locale,
  formEnabled,
  fallbackEmail,
  jsonLd,
}: Readonly<OpportunityDetailProps>) {
  const labels = dict.engage
  const open = isOpen(opportunity)
  const engageHref = href(locale, "engage")

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          // JSON.stringify output, with "<" escaped so the text cannot close the script.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}

      <PageHeader
        title={opportunity.title[locale]}
        intro={typeset(opportunity.summary[locale])}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        breadcrumbs={[
          { label: dict.navigation.home, href: href(locale, "home") },
          { label: dict.navigation.engage, href: engageHref },
          { label: opportunity.title[locale] },
        ]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <ul className="space-y-2 text-lg lg:col-span-4">
            <li className="font-semibold text-heart-ink">{labels.offer_kinds[opportunity.kind]}</li>
            <li>{labels.location.replace("{place}", opportunity.location[locale])}</li>
            <li className="text-muted-ink">
              {labels.published.replace("{date}", formatDay(opportunity.publishedOn, locale))}
            </li>
            <li className="font-semibold">
              {labels.deadline.replace("{date}", formatDay(opportunity.deadline, locale))}
            </li>
          </ul>

          <div className="max-w-[42rem] lg:col-span-8">
            {!open && (
              <p role="status" className="mb-8 rounded-md border-2 border-heart-ink bg-white p-5 font-semibold">
                {labels.closed.replace("{date}", formatDay(opportunity.deadline, locale))}
              </p>
            )}
            <div className="space-y-5 text-lg">
              {opportunity.description.map((paragraph) => (
                <p key={paragraph[locale].slice(0, 40)}>{typeset(paragraph[locale])}</p>
              ))}
            </div>
            <p className="mt-10">
              <Link href={`${engageHref}#offers`} className={linkClass}>
                {labels.all_offers}
              </Link>
            </p>
          </div>
        </div>
      </Section>

      {open && (
        <Section id="apply" tone="mist" title={labels.apply_title}>
          {opportunity.applyOnline && formEnabled ? (
            <div className="max-w-3xl">
              <ApplicationForm
                locale={locale}
                slug={opportunity.slug}
                labels={labels}
                common={dict.contact}
                fallbackEmail={fallbackEmail}
              />
            </div>
          ) : fallbackEmail ? (
            <p className="max-w-2xl text-lg">
              {labels.apply_by_email}{" "}
              <a href={`mailto:${fallbackEmail}`} className={linkClass}>
                {fallbackEmail}
              </a>
              .
            </p>
          ) : (
            <p className="max-w-2xl text-lg">
              {labels.apply_off}{" "}
              <Link href={href(locale, "contact")} className={linkClass}>
                {dict.navigation.contact}
              </Link>
            </p>
          )}
        </Section>
      )}
    </>
  )
}
