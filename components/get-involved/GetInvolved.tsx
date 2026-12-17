import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { PhotoHeader } from "@/components/ds/PhotoHeader"
import { Section } from "@/components/ds/Section"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import { ENGAGE_FORM_PHOTO, ENGAGE_HEADER_PHOTO, WAY_PHOTOS } from "@/lib/engage-photos"
import type { Locale } from "@/lib/i18n"
import { formatDay, type Opportunity } from "@/lib/opportunities"
import { href } from "@/lib/routes"
import { kindAnchor } from "@/lib/schemas/engage"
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

/** An in-page anchor as a plain <a>, any other target through next/link. */
function Go({ target, className, children }: Readonly<{ target: string; className?: string; children: ReactNode }>) {
  return target.startsWith("#") ? (
    <a href={target} className={className}>
      {children}
    </a>
  ) : (
    <Link href={target} className={className}>
      {children}
    </Link>
  )
}

/**
 * S'engager: the ways to act with ADAF, each with what to have ready (the
 * form then asks for exactly that), the proposal form, then the open offers.
 */
export function GetInvolved({ dict, locale, opportunities, formEnabled, fallbackEmail }: Readonly<GetInvolvedProps>) {
  const labels = dict.engage
  const pageHref = href(locale, "engage")
  // Without the form, the proposal links lead to the Contact page.
  const writeTarget = (kind: "partnership" | "volunteering") =>
    formEnabled ? `#${kindAnchor(kind)}` : href(locale, "contact")
  const ways = [
    { key: "partnership", target: writeTarget("partnership") },
    { key: "volunteering", target: writeTarget("volunteering") },
    { key: "work", target: "#offers" },
  ] as const
  const openCount =
    opportunities.length === 0
      ? labels.ways.work.count_none
      : opportunities.length === 1
        ? labels.ways.work.count_one
        : labels.ways.work.count_many.replace("{count}", String(opportunities.length))

  return (
    <>
      <PhotoHeader
        title={labels.title}
        intro={typeset(labels.intro)}
        photo={{
          src: ENGAGE_HEADER_PHOTO.src,
          alt: ENGAGE_HEADER_PHOTO.alt[locale],
          position: ENGAGE_HEADER_PHOTO.position,
        }}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.engage }]}
      >
        {/* Straight to each way's next step, from the top of the page. Phones: one
            full-width button per row, all the same size. */}
        <nav aria-label={labels.ways_title} className="mt-8 [text-shadow:none]">
          <ul className="grid gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
            {ways.map(({ key, target }) => (
              <li key={key}>
                <Button asChild variant="ghost" className="w-full bg-white text-heart-ink hover:bg-mist sm:w-auto">
                  <Go target={target}>{labels.ways[key].action}</Go>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      </PhotoHeader>

      <Section id="ways" title={labels.ways_title}>
        <ul className="grid gap-6 sm:gap-8 lg:grid-cols-3">
          {ways.map(({ key, target }) => (
            <li
              key={key}
              className="group overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_40px_-12px_rgb(109_13_20/0.18)] ring-1 ring-line md:grid md:grid-cols-5 lg:flex lg:flex-col"
            >
              {/* Decorative: the title says what the card is. Left out in data-saver mode. */}
              <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[3/2] md:col-span-2 md:aspect-auto lg:aspect-[3/2] saver:hidden">
                <Image
                  src={WAY_PHOTOS[key].src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col p-5 sm:p-8 md:col-span-3 lg:flex-1">
                <h3 className="text-2xl">{labels.ways[key].title}</h3>
                <p className="mt-3 text-lg">{typeset(labels.ways[key].body)}</p>
                {key === "work" && (
                  <p className="mt-4 self-start rounded-full bg-mist px-3 py-1 text-sm font-semibold text-heart-ink">
                    {openCount}
                  </p>
                )}
                <div className="mt-6 flex-1 border-t border-line pt-6">
                  <p className="font-semibold text-ink">{labels.prepare}</p>
                  <ul className="mt-3 space-y-2">
                    {labels.ways[key].prepare.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-heart" />
                        <span>{typeset(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button asChild variant="outline" className="mt-8 w-full sm:w-auto sm:self-start">
                  <Go target={target}>{labels.ways[key].action}</Go>
                </Button>
              </div>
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
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <EngageForm
                locale={locale}
                labels={labels}
                common={dict.contact}
                fallbackEmail={fallbackEmail}
                pageHref={`${pageHref}#write`}
              />
            </div>
            {/* Stays in view beside the long form on wide screens; left out on small ones. */}
            <div className="relative hidden aspect-[4/5] overflow-hidden rounded-lg lg:sticky lg:top-[calc(var(--navbar-height)+2rem)] lg:col-span-5 lg:block lg:self-start saver:lg:hidden">
              <Image src={ENGAGE_FORM_PHOTO.src} alt="" fill sizes="(min-width: 1024px) 40vw, 0px" className="object-cover" />
            </div>
          </div>
        ) : (
          <Link href={href(locale, "contact")} className={linkClass}>
            {labels.form_off_link}
          </Link>
        )}
      </Section>

      <Section id="offers" title={labels.offers_title}>
        {opportunities.length === 0 ? (
          <div className="max-w-2xl border-l-4 border-heart pl-5 text-lg md:pl-10">
            <p>{typeset(labels.offers_empty)}</p>
            <p className="mt-4">
              <Go target={writeTarget("volunteering")} className={linkClass}>
                {labels.offers_empty_action}
              </Go>
            </p>
          </div>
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
