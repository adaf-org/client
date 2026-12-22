import Image from "next/image"
import Link from "next/link"
import { PageHeader } from "@/components/ds/PageHeader"
import { Section } from "@/components/ds/Section"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { PROJECTS, PROJECTS_HEADER_PHOTO, projectName, type Project } from "@/lib/projects"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"

/** "En cours, depuis 1998" style line: status and period, whichever are known. */
export function projectWhen(project: Project, dict: Dictionary, locale: Locale): string | undefined {
  const status = project.status ? dict.projects[project.status] : undefined
  const period = project.period?.[locale]
  if (status && period) return `${status}, ${period.charAt(0).toLowerCase()}${period.slice(1)}`
  return status ?? period
}

export function ProjectsIndex({ dict, locale }: Readonly<{ dict: Dictionary; locale: Locale }>) {
  return (
    <>
      <PageHeader
        title={dict.projects.title}
        intro={typeset(dict.projects.intro)}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.projects }]}
        image={{ url: PROJECTS_HEADER_PHOTO.src, alt: PROJECTS_HEADER_PHOTO.alt[locale] }}
      />

      <Section title={dict.projects.all_projects} hideTitle>
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => {
            const cover = project.photos[0]
            const when = projectWhen(project, dict, locale)
            return (
              <li key={project.slug} className="group relative flex flex-col">
                <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-mist saver:hidden">
                  <Image
                    src={cover.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </div>
                <div className="mt-6 flex flex-1 flex-col border-t-[3px] border-heart pt-5">
                  <h2 className="text-3xl">
                    <Link
                      href={href(locale, "projects", project.slug)}
                      className="after:absolute after:inset-0 group-hover:underline"
                    >
                      {projectName(project, locale)}
                    </Link>
                  </h2>
                  {project.fullName && <p className="mt-1 text-base text-muted-ink">{project.fullName[locale]}</p>}
                  <p className="mt-4 text-lg">{typeset(project.summary[locale])}</p>
                  <dl className="mt-5 space-y-1 text-sm">
                    <div className="flex gap-2">
                      <dt className="font-semibold">{dict.projects.area}</dt>
                      <dd className="text-muted-ink">{project.area[locale]}</dd>
                    </div>
                    {when && (
                      <div className="flex gap-2">
                        <dt className="font-semibold">{dict.projects.status}</dt>
                        <dd className="text-muted-ink">{when}</dd>
                      </div>
                    )}
                  </dl>
                  <span
                    aria-hidden="true"
                    className="mt-6 text-base font-semibold text-heart-ink underline underline-offset-4 group-hover:text-brand"
                  >
                    {dict.projects.view_project}
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      </Section>
    </>
  )
}
