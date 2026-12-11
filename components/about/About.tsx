import { MediaText } from "@/components/ds/MediaText"
import { PageHeader } from "@/components/ds/PageHeader"
import { PeopleGrid } from "@/components/ds/PeopleGrid"
import { Section } from "@/components/ds/Section"
import { StatList } from "@/components/ds/StatList"
import type { Dictionary } from "@/lib/dictionaries"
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
  const items = (text ?? "").split(/\s*;\s*/).map((s) => s.replace(/\.$/, "").trim()).filter(Boolean)
  return items.map((s) => s.charAt(0).toUpperCase() + s.slice(1))
}

export function About({ aboutData, dict, locale }: Readonly<AboutProps>) {
  const { hero, commitment_statistics: figures, mission, vision, leadership_team: team, why_choose_us: why } = aboutData
  const missions = splitMissions(mission?.description)

  return (
    <>
      <PageHeader
        title={typeset(hero?.title) || dict.navigation.about}
        intro={typeset(hero?.description)}
        image={hero?.image}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.about }]}
      />

      {figures?.statistics?.length > 0 && (
        <Section id="figures" tone="mist" title={typeset(figures.title)} intro={typeset(figures.description)}>
          <StatList stats={figures.statistics} />
        </Section>
      )}

      {mission && (
        <Section id="mission">
          <MediaText image={mission.image}>
            <h2 id="mission-title" className="text-3xl md:text-4xl">
              {typeset(mission.title)}
            </h2>
            {missions.length > 1 ? (
              <ul className="mt-6 space-y-4">
                {missions.map((item) => (
                  <li key={item} className="flex gap-4 text-lg">
                    <span aria-hidden="true" className="mt-[0.55em] size-2.5 shrink-0 rotate-45 bg-heart" />
                    <span>{typeset(item)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-lg">{typeset(mission.description)}</p>
            )}
          </MediaText>
        </Section>
      )}

      {vision && (
        <Section id="vision" tone="mist">
          <MediaText image={vision.image} imageFirst>
            <h2 className="text-3xl md:text-4xl">{typeset(vision.title)}</h2>
            <p className="mt-6 text-xl leading-relaxed">{typeset(vision.description)}</p>
          </MediaText>
        </Section>
      )}

      {/* Founder: quote now; ADAF will send his photo and a short biography (nothing else is to be shown). */}
      <Section id="founder" title={dict.about.founder_title}>
        <figure className="max-w-4xl border-l-4 border-heart pl-6 md:pl-10">
          <span aria-hidden="true" className="block font-italic text-7xl leading-none text-heart">
            “
          </span>
          <blockquote className="-mt-6 font-italic text-2xl leading-snug text-ink md:text-3xl">
            <p>{typeset(dict.about.founder_quote)}</p>
          </blockquote>
          <figcaption className="mt-6 text-lg">
            <span className="font-bold text-ink">{dict.about.founder_name}</span>
            <span className="text-muted-ink">, {dict.about.founder_role}</span>
          </figcaption>
        </figure>
      </Section>

      {team?.members?.length > 0 && (
        <Section id="team" title={typeset(team.title)} intro={typeset(team.description)}>
          <PeopleGrid
            people={team.members.map((m) => ({ name: m.name, role: m.position, photo: m.image, profileUrl: m.social_network }))}
            profileLabel={(name) => dict.about.profile_of.replace("{name}", name)}
          />
        </Section>
      )}

      {why?.benefits?.length > 0 && (
        <Section id="why" tone="indigo" title={typeset(why.title)} intro={typeset(why.description)}>
          <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {why.benefits.map((benefit) => (
              <li key={benefit.title} className="border-t border-white/20 pt-6">
                <h3 className="text-xl">{typeset(benefit.title)}</h3>
                {benefit.description && <p className="mt-2">{typeset(benefit.description)}</p>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Kept visible while empty, at ADAF's request: the PDF will go here once published. */}
      <Section id="activity-report" title={dict.about.report_title}>
        <div className="rounded-lg border border-dashed border-muted-ink/40 bg-mist px-6 py-12 text-center">
          <span aria-hidden="true" className="mx-auto mb-5 block size-3 rotate-45 bg-heart" />
          <p className="mx-auto max-w-md text-lg text-muted-ink">{dict.about.report_pending}</p>
        </div>
      </Section>
    </>
  )
}
