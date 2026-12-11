import Image from "next/image"
import Link from "next/link"
import { Breadcrumbs } from "@/components/ds/Breadcrumbs"
import { Container } from "@/components/ds/Container"
import { CountUp } from "@/components/ds/CountUp"
import { NdopBand } from "@/components/ds/NdopBand"
import { Section } from "@/components/ds/Section"
import type { Dictionary } from "@/lib/dictionaries"
import { figureSuffix } from "@/lib/home-content"
import type { Locale } from "@/lib/i18n"
import { MUFFA_AGENCIES } from "@/lib/muffa"
import { PROJECTS, type Project } from "@/lib/projects"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { AgencyMap } from "./AgencyMap"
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
              { label: project.name },
            ]}
          />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-7">
              <h1 className="text-5xl leading-[1.04] tracking-[-0.02em] lg:text-7xl">{project.name}</h1>
              <p className="mt-4 text-xl text-muted-ink md:text-2xl">{project.fullName[locale]}</p>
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
          <Image src={cover.src} alt={cover.alt[locale]} fill priority sizes="100vw" className="object-cover" />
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
        <Section id="results" tone="brand" title={dict.projects.results}>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
            {project.figures.map((figure) => (
              <div key={figure.label.en} className="flex flex-col border-t border-white/30 pt-5">
                <dt className="order-2 mt-3 text-base">{figure.label[locale]}</dt>
                <dd className="order-1 text-4xl leading-none font-bold tracking-[-0.02em] text-white tabular-nums md:text-5xl">
                  <CountUp
                    value={figure.value}
                    locale={locale}
                    decimals={figure.decimals}
                    suffix={figureSuffix(figure, locale)}
                    still
                  />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-sm">{project.figuresSource[locale]}</p>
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
                />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="other-projects" tone="mist" title={dict.projects.all_projects}>
        <ul className="grid gap-6 sm:grid-cols-2">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={href(locale, "projects", other.slug)}
                className="group flex items-center gap-5 rounded-lg bg-white p-4 ring-1 ring-line hover:ring-heart-ink"
              >
                <span className="relative size-24 shrink-0 overflow-hidden rounded-md">
                  <Image src={other.photos[0].src} alt="" fill sizes="96px" className="object-cover" />
                </span>
                <span>
                  <span className="block text-2xl font-bold group-hover:underline">{other.name}</span>
                  <span className="mt-1 block text-base text-muted-ink">{other.fullName[locale]}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
