import Image from "next/image"
import Link from "next/link"
import { Breadcrumbs } from "@/components/ds/Breadcrumbs"
import { Container } from "@/components/ds/Container"
import { CountUp } from "@/components/ds/CountUp"
import { NdopBand } from "@/components/ds/NdopBand"
import { Section } from "@/components/ds/Section"
import { SectionNav, type SectionNavItem } from "@/components/ds/SectionNav"
import type { Dictionary } from "@/lib/dictionaries"
import { figureSuffix } from "@/lib/home-content"
import type { Locale } from "@/lib/i18n"
import { ISSUES } from "@/lib/magazine"
import { MUFFA_AGENCIES } from "@/lib/muffa"
import { PROJECTS, projectName, type Project, type ProjectPhoto } from "@/lib/projects"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { cn } from "@/lib/utils"
import { AgencyMap } from "./AgencyMap"
import { ProjectLinks } from "./ProjectLinks"
import { StatusBadge } from "./StatusBadge"

interface ProjectDetailProps {
  project: Project
  dict: Dictionary
  locale: Locale
}

function Bullets({ items }: Readonly<{ items: string[] }>) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.55em] size-2 shrink-0 rotate-45 bg-heart" />
          <span>{typeset(item)}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * A project page laid out like a development institution's project sheet:
 * identity and status first, a bar to move between sections, the text beside
 * a fact sheet, then results with their source, pictures, the magazine
 * issues that cover the project and the other projects.
 */
export function ProjectDetail({ project, dict, locale }: Readonly<ProjectDetailProps>) {
  const [cover, ...gallery] = project.photos
  const name = projectName(project, locale)
  const others = PROJECTS.filter((other) => other.slug !== project.slug)
  const issues = ISSUES.filter((issue) => issue.projects.includes(project.slug))
  const status = project.status ? dict.projects[project.status] : undefined
  const [lede, ...paragraphs] = project.description

  const sections: (SectionNavItem | false)[] = [
    { id: "overview", label: dict.projects.overview },
    project.figures.length > 0 && { id: "results", label: dict.projects.results },
    Boolean(project.services) && { id: "services", label: dict.projects.services_title },
    Boolean(project.agencyMap) && { id: "agencies", label: dict.projects.agencies_title },
    gallery.length > 0 && { id: "gallery", label: dict.projects.gallery },
    issues.length > 0 && { id: "publications", label: dict.projects.publications },
    { id: "other-projects", label: dict.projects.other_projects },
  ]
  const navItems = sections.filter((section): section is SectionNavItem => section !== false)

  return (
    // Solid white over the site's paper texture: a project sheet reads as a clean document.
    <div className="bg-white [&_section[id]]:scroll-mt-[calc(var(--navbar-height)+3.5rem)]">
      <header>
        <Container className="pt-8 pb-10 md:pt-10 md:pb-14">
          <Breadcrumbs
            label={dict.a11y.breadcrumb}
            items={[
              { label: dict.navigation.home, href: href(locale, "home") },
              { label: dict.navigation.projects, href: href(locale, "projects") },
              { label: name },
            ]}
          />
          <p className="mt-8 flex flex-wrap items-center gap-3 text-base">
            <span className="font-semibold text-heart-ink">{project.domain[locale]}</span>
            {project.status && status && <StatusBadge status={project.status} label={status} />}
          </p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-[1.04] tracking-[-0.02em] lg:text-7xl">{name}</h1>
          {project.fullName && <p className="mt-4 max-w-3xl text-xl text-muted-ink md:text-2xl">{project.fullName[locale]}</p>}
          <p className="mt-8 max-w-[42rem] text-xl leading-relaxed md:text-2xl md:leading-relaxed">{typeset(project.summary[locale])}</p>
        </Container>

        <figure>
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
          <Container as="figcaption" aria-hidden="true" className="mt-3 text-sm text-muted-ink">
            {cover.alt[locale]}
          </Container>
        </figure>
        <NdopBand tone="heart" className="mt-10 md:mt-12" />
      </header>

      <SectionNav items={navItems} label={dict.projects.on_this_page} />

      <section id="overview" aria-labelledby="overview-title" className="py-16 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <h2 id="overview-title" className="text-3xl md:text-4xl">
                {dict.projects.overview}
              </h2>
              <div className="mt-8 max-w-[44rem] space-y-6 text-lg leading-relaxed md:text-xl md:leading-relaxed">
                {lede && <p className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">{typeset(lede[locale])}</p>}
                {paragraphs.map((paragraph) => (
                  <p key={paragraph.en}>{typeset(paragraph[locale])}</p>
                ))}
              </div>

              {project.adafRole && (
                <aside aria-labelledby="adaf-role" className="mt-12 max-w-[44rem] border-l-4 border-heart bg-mist px-6 py-7 md:px-8">
                  <h3 id="adaf-role" className="text-2xl">
                    {dict.projects.adaf_role}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed">{typeset(project.adafRole[locale])}</p>
                </aside>
              )}
            </div>

            <aside aria-labelledby="at-a-glance" className="lg:col-span-4">
              <div className="rounded-lg bg-white p-6 ring-1 ring-line md:p-7 lg:sticky lg:top-[calc(var(--navbar-height)+5rem)]">
                <h2 id="at-a-glance" className="text-xl">
                  {dict.projects.at_a_glance}
                </h2>
                <dl className="mt-4 text-base">
                  <GlanceRow term={dict.projects.domain}>{project.domain[locale]}</GlanceRow>
                  {project.status && status && (
                    <GlanceRow term={dict.projects.status}>
                      <StatusBadge status={project.status} label={status} />
                    </GlanceRow>
                  )}
                  {project.period && <GlanceRow term={dict.projects.period}>{project.period[locale]}</GlanceRow>}
                  <GlanceRow term={dict.projects.area}>{project.area[locale]}</GlanceRow>
                  {project.partners.length > 0 && (
                    <GlanceRow term={dict.projects.partners}>
                      <ul className="space-y-1">
                        {project.partners.map((partner) => (
                          <li key={partner}>{partner}</li>
                        ))}
                      </ul>
                    </GlanceRow>
                  )}
                </dl>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {project.figures.length > 0 && (
        <Section id="results" tone="brand" title={dict.projects.results}>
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
                project.figureGroups.length === 4 ? "md:grid-cols-2" : project.figureGroups.length >= 3 ? "lg:grid-cols-3" : "md:grid-cols-2",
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

          <p className="mt-12 max-w-3xl border-t border-white/20 pt-6 text-sm text-brand-200">
            {typeset(project.figuresSource[locale])}
          </p>
        </Section>
      )}

      {project.services && (
        <Section id="services" title={dict.projects.services_title}>
          <div className="grid gap-10 md:grid-cols-12">
            <div className="grid gap-10 sm:grid-cols-2 md:col-span-7">
              {[
                { title: dict.partners.financial_services, items: project.services.financial[locale] },
                { title: dict.partners.non_financial_services, items: project.services.nonFinancial[locale] },
              ].map((group) => (
                <div key={group.title}>
                  <h3 className="text-2xl">{group.title}</h3>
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
          <Gallery photos={gallery} locale={locale} />
        </Section>
      )}

      {issues.length > 0 && (
        <Section id="publications" tone="mist" title={dict.projects.publications} intro={dict.projects.publications_intro}>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {issues.map((issue) => (
              <li key={issue.number}>
                <article className="group relative flex h-full gap-5 rounded-lg bg-white p-5 ring-1 ring-line hover:ring-heart-ink">
                  <Image
                    src={issue.cover.src}
                    alt=""
                    width={issue.cover.width}
                    height={issue.cover.height}
                    sizes="96px"
                    className="h-auto w-24 shrink-0 self-start rounded-sm shadow-[0_6px_16px_-8px_rgb(31_26_28/0.45)]"
                  />
                  <div>
                    <h3 className="text-xl">
                      <Link
                        href={`${href(locale, "news")}#magazine-title`}
                        className="text-ink no-underline after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4"
                      >
                        {dict.news.magazine_issue.replace("{number}", String(issue.number))}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted-ink">{issue.date[locale]}</p>
                    <p className="mt-3 text-base">{typeset(issue.headline[locale])}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="other-projects" title={dict.projects.other_projects}>
        <ProjectLinks projects={others} locale={locale} className="lg:grid-cols-3" />
      </Section>
    </div>
  )
}

function GlanceRow({ term, children }: Readonly<{ term: string; children: React.ReactNode }>) {
  return (
    <div className="border-t border-line py-3 first:border-t-0 first:pt-0">
      <dt className="text-sm font-semibold text-muted-ink">{term}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  )
}

/**
 * Captioned pictures. Three or six fill rows of three; otherwise rows of two,
 * the first picture across the full width when the count is odd, so no row
 * is left with a single picture.
 */
function Gallery({ photos, locale }: Readonly<{ photos: ProjectPhoto[]; locale: Locale }>) {
  const threes = photos.length % 3 === 0
  const leadWide = !threes && photos.length % 2 === 1

  return (
    <ul className={cn("grid gap-x-5 gap-y-8 sm:grid-cols-2", threes && "lg:grid-cols-3")}>
      {photos.map((photo, index) => {
        const wide = leadWide && index === 0
        return (
          <li key={photo.src} className={cn(wide && "sm:col-span-2")}>
            <figure>
              <div className={cn("relative overflow-hidden rounded-md bg-mist", wide ? "aspect-[3/2] sm:aspect-[21/9]" : "aspect-[3/2]")}>
                <Image
                  src={photo.src}
                  alt={photo.alt[locale]}
                  fill
                  sizes={wide ? "(min-width: 1200px) 1140px, 100vw" : threes ? "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1200px) 560px, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover"
                  style={{ objectPosition: photo.focus }}
                />
              </div>
              <figcaption aria-hidden="true" className="mt-2.5 text-sm text-muted-ink">
                {photo.alt[locale]}
              </figcaption>
            </figure>
          </li>
        )
      })}
    </ul>
  )
}
