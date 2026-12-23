import Image from "next/image"
import { FounderSection } from "./FounderSection"
import { Governance } from "./Governance"
import { Identity } from "./Identity"
import { Milestones } from "./Milestones"
import { PageHeader } from "@/components/ds/PageHeader"
import { Section } from "@/components/ds/Section"
import { StatList } from "@/components/ds/StatList"
import type { Dictionary } from "@/lib/dictionaries"
import { ABOUT_HEADER_PHOTO } from "@/lib/header-photos"
import type { Locale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import type { AboutData } from "@/types"

interface AboutProps {
  aboutData: AboutData
  dict: Dictionary
  locale: Locale
}

/** The mission is stored as one sentence of items separated by ";": show it as a list. */
function splitMissions(text: string | null | undefined): string[] {
  const items = (text ?? "")
    .split(/\s*;\s*/)
    .map((s) => s.replace(/\.$/, "").trim())
    .filter(Boolean)
  return items.map((s) => s.charAt(0).toUpperCase() + s.slice(1))
}

/** The vision's first sentence is set large; the rest of the text follows it. */
function splitLead(text: string | null | undefined): { lead: string; rest: string } {
  const match = (text ?? "").trim().match(/^(.+?[.!?])\s+([\s\S]+)$/)
  return match ? { lead: match[1], rest: match[2] } : { lead: (text ?? "").trim(), rest: "" }
}

/**
 * The CMS calls the MC² "microbanks"; they are rural development mutuals (ADAF,
 * Dec 2026). Corrected here: the CMS also feeds the live site.
 */
function mc2Wording(label: string): string {
  return label.replace(/\bmicro-?banks\b/i, "rural development mutuals").replace(/\bmicro-?banques\b/i, "mutuelles de développement rural")
}

export function About({ aboutData, dict, locale }: Readonly<AboutProps>) {
  // The CMS team (stock photos) and "why choose us" (template text) stay hidden until ADAF sends real content.
  const { hero, commitment_statistics: figures, mission, vision } = aboutData
  const labels = dict.about
  const missions = splitMissions(mission?.description)
  const visionText = splitLead(vision?.description)

  return (
    <>
      <PageHeader
        title={typeset(hero?.title) || dict.navigation.about}
        intro={typeset(hero?.description)}
        image={{ url: ABOUT_HEADER_PHOTO.src, alt: ABOUT_HEADER_PHOTO.alt[locale] }}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.about }]}
      />

      <Identity locale={locale} title={labels.identity_title} />

      {mission && (
        <Section id="mission">
          <div className="grid gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-5">
              <h2 id="mission-title" className="text-3xl md:text-4xl">
                {typeset(mission.title)}
              </h2>
              {mission.image?.url && (
                <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-lg md:aspect-[4/5]">
                  <Image
                    src={mission.image.url}
                    alt={mission.image.alt ?? ""}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
            {missions.length > 1 ? (
              <ul className="border-b border-line md:col-span-7 md:self-center">
                {missions.map((item) => (
                  <li
                    key={item}
                    className="flex gap-5 border-t border-line py-6 text-xl leading-snug text-ink md:py-7 md:text-2xl"
                  >
                    <span aria-hidden="true" className="mt-[0.45em] size-2.5 shrink-0 rotate-45 bg-heart" />
                    <span>{typeset(item)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xl leading-relaxed md:col-span-7 md:self-center">{typeset(mission.description)}</p>
            )}
          </div>
        </Section>
      )}

      {vision && (
        <Section id="vision" tone="brand">
          <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-14">
            <div className="md:col-span-7">
              <h2 id="vision-title" className="text-xl">
                {typeset(vision.title)}
              </h2>
              <p className="mt-6 text-4xl leading-[1.05] font-bold tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
                {typeset(visionText.lead)}
              </p>
              {visionText.rest && <p className="mt-8 max-w-xl text-lg leading-relaxed">{typeset(visionText.rest)}</p>}
            </div>
            {vision.image?.url && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:col-span-5">
                <Image
                  src={vision.image.url}
                  alt={vision.image.alt ?? ""}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </Section>
      )}

      <Milestones locale={locale} title={labels.history_title} intro={labels.history_intro} />

      {figures?.statistics?.length > 0 && (
        <Section id="figures" tone="mist" title={typeset(figures.title)} intro={typeset(figures.description)}>
          <StatList stats={figures.statistics.map((stat) => ({ ...stat, label: mc2Wording(stat.label) }))} />
        </Section>
      )}

      <FounderSection dict={dict} locale={locale} />

      <Governance locale={locale} title={labels.governance_title} intro={labels.governance_intro} />

      {/* Kept visible while empty, at ADAF's request: the PDF will go here once published. */}
      <Section id="activity-report" title={labels.report_title}>
        <div className="rounded-lg border border-dashed border-muted-ink/40 bg-mist px-6 py-12 text-center">
          <span aria-hidden="true" className="mx-auto mb-5 block size-3 rotate-45 bg-heart" />
          <p className="mx-auto max-w-md text-lg text-muted-ink">{labels.report_pending}</p>
        </div>
      </Section>
    </>
  )
}
