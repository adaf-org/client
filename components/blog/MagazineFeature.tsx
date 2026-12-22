import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { ISSUES, MAGAZINE_TITLE } from "@/lib/magazine"
import { projectBySlug, projectName } from "@/lib/projects"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { cn } from "@/lib/utils"

interface MagazineFeatureProps {
  locale: Locale
  labels: Dictionary["news"]
}

/**
 * ADAF's magazine: what it is, then the issues we have, side by side like
 * copies on a shelf, each with the projects it reports on.
 */
export function MagazineFeature({ locale, labels }: Readonly<MagazineFeatureProps>) {
  return (
    <div className="grid gap-14 md:grid-cols-12 md:gap-16">
      <div className="md:col-span-5">
        <h2 id="magazine-title" className="text-4xl leading-tight tracking-[-0.01em] md:text-5xl">
          <cite>{MAGAZINE_TITLE}</cite>
        </h2>
        <p className="mt-6 max-w-xl text-lg md:text-xl md:leading-relaxed">{typeset(labels.magazine_body)}</p>
        <p className="mt-6 max-w-xl text-muted-ink">{typeset(labels.magazine_issues)}</p>
        <Button asChild size="lg" variant="outline" className="mt-8">
          <Link href={href(locale, "contact")}>{labels.magazine_contact}</Link>
        </Button>
      </div>

      <ul className="grid grid-cols-2 items-start gap-x-5 gap-y-12 sm:grid-cols-3 sm:gap-x-8 md:col-span-7">
        {ISSUES.map((issue, index) => {
          const projects = issue.projects.map((slug) => projectBySlug(slug)).filter((project) => project !== undefined)
          return (
            <li key={issue.number} className={cn(index % 2 === 1 && "mt-10 md:mt-16")}>
              <article aria-labelledby={`issue-${issue.number}`}>
                <Image
                  src={issue.cover.src}
                  width={issue.cover.width}
                  height={issue.cover.height}
                  alt={issue.cover.alt[locale]}
                  sizes="(min-width: 768px) 18vw, (min-width: 640px) 30vw, 45vw"
                  className="h-auto w-full rounded-sm shadow-[0_20px_40px_-24px_rgb(0_0_0/0.6)]"
                />
                <h3 id={`issue-${issue.number}`} className="mt-6 text-lg font-semibold">
                  {labels.magazine_issue.replace("{number}", String(issue.number))}{" "}
                  <span className="block font-normal text-muted-ink">{issue.date[locale]}</span>
                </h3>
                <p className="mt-2 text-sm sm:text-base">{typeset(issue.headline[locale])}</p>

                {projects.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm text-muted-ink">{labels.magazine_in_issue}</p>
                    <ul className="mt-1 divide-y divide-line border-y border-line">
                      {projects.map((project) => (
                        <li key={project.slug}>
                          <Link
                            href={href(locale, "projects", project.slug)}
                            className="block py-2 text-sm font-semibold text-brand hover:underline focus-visible:outline-offset-4 sm:text-base"
                          >
                            {projectName(project, locale)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
