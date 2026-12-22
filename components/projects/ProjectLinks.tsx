import Image from "next/image"
import Link from "next/link"
import type { Locale } from "@/lib/i18n"
import { projectName, type Project } from "@/lib/projects"
import { href } from "@/lib/routes"
import { cn } from "@/lib/utils"

/** Compact links to project pages: thumbnail, name and full name. */
export function ProjectLinks({
  projects,
  locale,
  className,
}: Readonly<{ projects: Project[]; locale: Locale; className?: string }>) {
  return (
    <ul className={cn("grid gap-6 sm:grid-cols-2", className)}>
      {projects.map((project) => (
        <li key={project.slug}>
          <Link
            href={href(locale, "projects", project.slug)}
            className="group flex h-full items-center gap-5 rounded-lg bg-white p-4 ring-1 ring-line hover:ring-heart-ink"
          >
            <span className="relative size-24 shrink-0 overflow-hidden rounded-md">
              <Image src={project.photos[0].src} alt="" fill sizes="96px" className="object-cover" />
            </span>
            <span>
              <span className="block text-2xl font-bold group-hover:underline">{projectName(project, locale)}</span>
              {project.fullName && <span className="mt-1 block text-base text-muted-ink">{project.fullName[locale]}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
