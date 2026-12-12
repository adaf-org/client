import Link from "next/link"
import { PageHeader } from "@/components/ds/PageHeader"
import { Section } from "@/components/ds/Section"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { formatDay, type Opportunity } from "@/lib/opportunities"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { EngageForm } from "./EngageForm"

interface GetInvolvedProps {
  dict: Dictionary
  locale: Locale
  /** Open opportunities, the closest deadline first. */
  opportunities: Opportunity[]
  /** False until messages have somewhere to go (see lib/mailer.ts). */
  formEnabled: boolean
  /** ADAF's address, offered when sending fails. */
  fallbackEmail?: string
}

const linkClass =
  "font-semibold text-heart-ink underline decoration-transparent underline-offset-4 transition-colors hover:text-brand hover:decoration-current"

const WAYS = [
  { key: "partnership", target: "#write" },
  { key: "volunteering", target: "#write" },
  { key: "work", target: "#offers" },
] as const

/** S'engager: the ways to act with ADAF, the proposal form, then the open offers. */
export function GetInvolved({ dict, locale, opportunities, formEnabled, fallbackEmail }: Readonly<GetInvolvedProps>) {
  const labels = dict.engage
  const pageHref = href(locale, "engage")

  return (
    <>
      <PageHeader
        title={labels.title}
        intro={typeset(labels.intro)}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.engage }]}
      />

      <Section id="ways" title={labels.ways_title}>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-0">
          {WAYS.map(({ key, target }) => (
            <li
              key={key}
              className="flex flex-col border-t-[3px] border-heart pt-6 md:border-t-0 md:border-l md:border-line md:px-8 md:pt-0 md:first:border-l-0 md:first:pl-0"
            >
              <h3 className="text-2xl">{labels.ways[key].title}</h3>
              <p className="mt-3 flex-1 text-lg">{typeset(labels.ways[key].body)}</p>
              <p className="mt-5">
                <a href={target} className={linkClass}>
                  {labels.ways[key].action}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="write"
        tone="mist"
        title={labels.form_title}
        intro={typeset(formEnabled ? labels.form_intro : labels.form_off)}
      >
        {formEnabled ? (
          <div className="max-w-3xl">
            <EngageForm
              locale={locale}
              labels={labels}
              common={dict.contact}
              fallbackEmail={fallbackEmail}
              pageHref={`${pageHref}#write`}
            />
          </div>
        ) : (
          <Link href={href(locale, "contact")} className={linkClass}>
            {labels.form_off_link}
          </Link>
        )}
      </Section>

      <Section id="offers" title={labels.offers_title}>
        {opportunities.length === 0 ? (
          <p className="max-w-2xl text-lg">{typeset(labels.offers_empty)}</p>
        ) : (
          <ul className="divide-y divide-line border-y border-line">
            {opportunities.map((opportunity) => (
              <li key={opportunity.slug} className="grid gap-3 py-8 md:grid-cols-12 md:gap-8">
                <p className="font-semibold text-heart-ink md:col-span-2">{labels.offer_kinds[opportunity.kind]}</p>
                <div className="md:col-span-7">
                  <h3 className="text-2xl">
                    <Link
                      href={href(locale, "engage", opportunity.slug)}
                      className="text-inherit no-underline hover:underline"
                    >
                      {opportunity.title[locale]}
                    </Link>
                  </h3>
                  <p className="mt-2 text-lg">{typeset(opportunity.summary[locale])}</p>
                </div>
                <div className="md:col-span-3">
                  <p className="text-muted-ink">{labels.location.replace("{place}", opportunity.location[locale])}</p>
                  <p className="mt-1 font-semibold">
                    {labels.deadline.replace("{date}", formatDay(opportunity.deadline, locale))}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  )
}
