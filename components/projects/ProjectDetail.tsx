import Image from "next/image"
import { Breadcrumbs } from "@/components/ds/Breadcrumbs"
import { Container } from "@/components/ds/Container"
import { CountUp } from "@/components/ds/CountUp"
import { NdopBand } from "@/components/ds/NdopBand"
import { Section } from "@/components/ds/Section"
import type { Dictionary } from "@/lib/dictionaries"
import { figureSuffix } from "@/lib/home-content"
import type { Locale } from "@/lib/i18n"
import { MUFFA_AGENCIES } from "@/lib/muffa"
import { PROJECTS, projectName, type Project } from "@/lib/projects"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { cn } from "@/lib/utils"
import { AgencyMap } from "./AgencyMap"
import { ProjectLinks } from "./ProjectLinks"
import { projectWhen } from "./ProjectsIndex"

interface ProjectDetailProps {
  project: Project
  dict: Dictionary
  locale: Locale
}

function Bullets({ items }: Readonly<{ items: string[] }>) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.55em] size-2 shrink-0 rotate-45 bg-heart" />
          <span>{typeset(item)}</span>
        </li>
      ))}
    </ul>
  )
}

export function ProjectDetail({ project, dict, locale }: Readonly<ProjectDetailProps>) {
  const [cover, ...gallery] = project.photos
  const when = projectWhen(project, dict, locale)
  const others = PROJECTS.filter((other) => other.slug !== project.slug)

  const facts = [
    { term: dict.projects.domain, value: project.domain[locale] },
    { term: dict.projects.area, value: project.area[locale] },
    when ? { term: dict.projects.status, value: when } : null,
    project.partners.length ? { term: dict.projects.partners, value: project.partners.join(", ") } : null,
  ].filter((fact) => fact !== null)

  return (
    <>
      <header>
        <Container className="pt-8 pb-12 md:pt-10 md:pb-16">
          <Breadcrumbs
            label={dict.a11y.breadcrumb}
            items={[
              { label: dict.navigation.home, href: href(locale, "home") },
              { label: dict.navigation.projects, href: href(locale, "projects") },
              { label: projectName(project, locale) },
            ]}
          />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-7">
              <h1 className="text-5xl leading-[1.04] tracking-[-0.02em] lg:text-7xl">{projectName(project, locale)}</h1>
              {project.fullName && <p className="mt-4 text-xl text-muted-ink md:text-2xl">{project.fullName[locale]}</p>}
              <p className="mt-8 max-w-[38rem] text-lg md:text-xl">{typeset(project.summary[locale])}</p>
            </div>
            <dl className="self-end border-t-[3px] border-heart md:col-span-5">
              {facts.map((fact) => (
                <div key={fact.term} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-3">
                  <dt className="font-semibold">{fact.term}</dt>
                  <dd className="text-muted-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
        <div className="relative aspect-[16/9] max-h-[75vh] w-full overflow-hidden md:aspect-[21/9]">
          <Image
            src={cover.src}
            alt={cover.alt[locale]}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: cover.focus }}
          />
        </div>
        <NdopBand tone="heart" className="mt-12 md:mt-16" />
      </header>

      <Section>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-6 text-lg md:col-span-7 md:text-xl md:leading-relaxed">
            {project.description.map((paragraph) => (
              <p key={paragraph.en}>{typeset(paragraph[locale])}</p>
            ))}
          </div>
          {project.adafRole && (
            <aside aria-labelledby="adaf-role" className="md:col-span-5">
              <div className="rounded-lg bg-mist p-6 md:p-8">
                <h2 id="adaf-role" className="text-2xl">
                  {dict.projects.adaf_role}
                </h2>
                <p className="mt-4 text-lg">{typeset(project.adafRole[locale])}</p>
              </div>
            </aside>
          )}
        </div>
      </Section>

      {project.figures.length > 0 && (
        <Section id="results" tone="brand" title={dict.projects.results} intro={project.figuresSource[locale]}>
          {/* Headline figures, large and counting up, then the rest grouped by theme in quiet panels. */}
          <dl
            className={cn(
              "grid gap-y-10 sm:grid-cols-2 lg:gap-x-0 lg:divide-x lg:divide-white/20",
              project.figures.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2",
            )}
          >
            {project.figures.map((figure) => (
              <div key={figure.label.en} className="flex flex-col lg:px-10 lg:first:pl-0 lg:last:pr-0">
                <dt className="order-2 mt-4 max-w-xs text-lg text-brand-200 lg:mb-6">{figure.label[locale]}</dt>
                <dd className="order-1 text-6xl leading-none font-bold tracking-[-0.03em] text-white tabular-nums md:text-7xl">
                  <CountUp
                    value={figure.value}
                    locale={locale}
                    decimals={figure.decimals}
                    suffix={figureSuffix(figure, locale)}
                    plain={figure.isYear}
                    still={figure.isYear}
                  />
                </dd>
                <span aria-hidden="true" className="order-3 mt-6 block h-1 w-12 rounded-full bg-heart lg:mt-auto" />
              </div>
            ))}
          </dl>

          {project.figureGroups && project.figureGroups.length > 0 && (
            <div
              className={cn(
                "mt-16 grid gap-5 md:mt-20",
                project.figureGroups.length >= 3 ? "lg:grid-cols-3" : "md:grid-cols-2",
              )}
            >
              {project.figureGroups.map((group) => (
                <div key={group.title.en} className="rounded-2xl bg-white/[0.07] p-6 ring-1 ring-white/15 md:p-7">
                  <h3 className="flex items-center gap-3 text-lg">
                    <span aria-hidden="true" className="size-2 rotate-45 bg-heart" />
                    {group.title[locale]}
                  </h3>
                  <dl className="mt-4">
                    {group.figures.map((figure) => (
                      <div
                        key={figure.label.en}
                        className="flex items-baseline justify-between gap-6 border-t border-white/15 py-3.5"
                      >
                        <dt className="text-base text-brand-200">{figure.label[locale]}</dt>
                        <dd className="shrink-0 text-2xl font-bold tracking-[-0.02em] whitespace-nowrap text-white tabular-nums">
                          <CountUp
                            value={figure.value}
                            locale={locale}
                            decimals={figure.decimals}
                            suffix={figureSuffix(figure, locale)}
                            plain={figure.isYear}
                            still
                          />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          )}
        </Section>
      )}

      {project.services && (
        <Section>
          <div className="grid gap-10 md:grid-cols-12">
            <div className="grid gap-10 sm:grid-cols-2 md:col-span-7">
              {[
                { title: dict.partners.financial_services, items: project.services.financial[locale] },
                { title: dict.partners.non_financial_services, items: project.services.nonFinancial[locale] },
              ].map((group) => (
                <div key={group.title}>
                  <h2 className="text-2xl">{group.title}</h2>
                  <Bullets items={group.items} />
                </div>
              ))}
            </div>
            {project.motto && (
              <figure className="self-center border-l-4 border-heart pl-6 md:col-span-5">
                <blockquote className="text-2xl font-italic md:text-3xl">
                  {locale === "fr" ? typeset(`« ${project.motto.fr} »`) : `“${project.motto.en}”`}
                </blockquote>
                <figcaption className="mt-3 text-base text-muted-ink">{dict.partners.motto_label}</figcaption>
              </figure>
            )}
          </div>
        </Section>
      )}

      {project.agencyMap && (
        <Section id="agencies" tone="mist" title={dict.projects.agencies_title} intro={dict.projects.agencies_intro}>
          <AgencyMap
            agencies={MUFFA_AGENCIES}
            labels={{
              region: dict.projects.map_label,
              allCities: dict.projects.all_cities,
              showOnMap: dict.projects.show_on_map,
              headOffice: dict.projects.head_office,
              branch: dict.projects.branch,
              phone: dict.projects.phone,
              email: dict.projects.email,
              approxNote: dict.projects.approx_note,
            }}
          />
        </Section>
      )}

      {gallery.length > 0 && (
        <Section id="gallery" title={dict.projects.gallery}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((photo) => (
              <li key={photo.src} className="relative aspect-[3/2] overflow-hidden rounded-lg bg-mist">
                <Image
                  src={photo.src}
                  alt={photo.alt[locale]}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: photo.focus }}
                />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="other-projects" tone="mist" title={dict.projects.all_projects}>
        <ProjectLinks projects={others} locale={locale} />
      </Section>
    </>
  )
}
