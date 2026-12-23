import { PageHeader } from "@/components/ds/PageHeader"
import { Section } from "@/components/ds/Section"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { PROJECTS, PROJECTS_HEADER_PHOTO, projectName, type Project } from "@/lib/projects"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { ProjectCatalogue, type CatalogueItem } from "./ProjectCatalogue"

/** "En cours, depuis 1998" style line: status and period, whichever are known. */
export function projectWhen(project: Project, dict: Dictionary, locale: Locale): string | undefined {
  const status = project.status ? dict.projects[project.status] : undefined
  const period = project.period?.[locale]
  if (status && period) return `${status}, ${period.charAt(0).toLowerCase()}${period.slice(1)}`
  return status ?? period
}

export function ProjectsIndex({ dict, locale }: Readonly<{ dict: Dictionary; locale: Locale }>) {
  const items: CatalogueItem[] = PROJECTS.map((project) => ({
    slug: project.slug,
    href: href(locale, "projects", project.slug),
    name: projectName(project, locale),
    fullName: project.fullName?.[locale],
    summary: typeset(project.summary[locale]),
    domain: project.domain[locale],
    status: project.status,
    statusLabel: project.status ? dict.projects[project.status] : undefined,
    when: project.period?.[locale],
    area: project.area[locale],
    partners: project.partners,
    image: { src: project.photos[0].src, focus: project.photos[0].focus },
  }))

  return (
    // Solid white: no site paper texture behind the catalogue.
    <div className="bg-white">
      <PageHeader
        title={dict.projects.title}
        intro={typeset(dict.projects.intro)}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.projects }]}
        image={{ url: PROJECTS_HEADER_PHOTO.src, alt: PROJECTS_HEADER_PHOTO.alt[locale] }}
      />

      <Section title={dict.projects.all_projects} hideTitle className="pt-10 md:pt-14">
        <ProjectCatalogue
          items={items}
          labels={{
            filter_label: dict.projects.filter_label,
            filter_domain: dict.projects.filter_domain,
            filter_status: dict.projects.filter_status,
            filter_all: dict.projects.filter_all,
            showing: dict.projects.showing,
            no_match: dict.projects.no_match,
            clear: dict.projects.clear,
            area: dict.projects.area,
            status: dict.projects.status,
            period: dict.projects.period,
            partners: dict.projects.partners,
            view_project: dict.projects.view_project,
            ongoing: dict.projects.ongoing,
            completed: dict.projects.completed,
          }}
        />
      </Section>
    </div>
  )
}
