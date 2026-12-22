import Image from "next/image"
import Link from "next/link"
import { CountUp } from "@/components/ds/CountUp"
import { PageHeader } from "@/components/ds/PageHeader"
import { Section } from "@/components/ds/Section"
import { REGIONS } from "@/lib/cameroon-regions"
import type { Dictionary } from "@/lib/dictionaries"
import { figureSuffix } from "@/lib/home-content"
import { IMPACT_DATES, IMPACT_HEADER_PHOTO, IMPACT_PHOTOS, IMPACT_PROJECTS, regionPresence } from "@/lib/impact"
import { projectName } from "@/lib/projects"
import type { Locale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { cn } from "@/lib/utils"
import { RegionMap } from "./RegionMap"

interface ImpactProps {
  dict: Dictionary
  locale: Locale
}

function Swatch({ className }: Readonly<{ className: string }>) {
  return <span aria-hidden="true" className={cn("mt-1 size-4 shrink-0", className)} />
}

/** Impact page: where ADAF works (map + table), then each programme's dated figures. */
export function Impact({ dict, locale }: Readonly<ImpactProps>) {
  const labels = dict.impact
  const presence = regionPresence()
  const names = new Map(REGIONS.map((region) => [region.code, region.name[locale]]))
  const unitsLabel = (units: number) =>
    units === 0
      ? labels.units_none
      : (units === 1 ? labels.units_one : labels.units_other).replace("{count}", String(units))
  // Regions with units first, then the others in alphabetical order.
  const rows = [...presence].sort((a, b) => b.muffaUnits - a.muffaUnits)

  return (
    <>
      <PageHeader
        title={labels.title}
        intro={typeset(labels.intro)}
        image={{ url: IMPACT_HEADER_PHOTO.src, alt: IMPACT_HEADER_PHOTO.alt[locale] }}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.impact }]}
      />

      <Section id="map" tone="mist" title={labels.map_title} intro={typeset(labels.map_intro)}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none">
            <RegionMap
              locale={locale}
              presence={presence}
              title={labels.map_title}
              regionLabel={(name, units) => `${name}${locale === "fr" ? "\u00a0:" : ":"} ${unitsLabel(units)}`}
            />
          </div>

          <div className="lg:col-span-6">
            <ul className="space-y-3 text-base">
              <li className="flex gap-3">
                <Swatch className="bg-brand" />
                {labels.legend_muffa}
              </li>
              <li className="flex gap-3">
                <Swatch className="bg-brand-200" />
                {labels.legend_mc2}
              </li>
              <li className="flex gap-3">
                <Swatch className="rounded-full border-2 border-ink bg-white" />
                {labels.legend_city}
              </li>
            </ul>

            <table className="mt-10 w-full text-left text-base">
              <caption className="mb-3 text-left text-sm text-muted-ink">{labels.table_caption}</caption>
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="py-2 pr-4 font-bold">
                    {labels.col_region}
                  </th>
                  <th scope="col" className="py-2 pr-4 text-right font-bold">
                    {labels.col_units}
                  </th>
                  <th scope="col" className="py-2 font-bold">
                    {labels.col_cities}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.code}
                    id={`region-${row.code}`}
                    className="scroll-mt-28 border-b border-line target:bg-brand-200"
                  >
                    <th scope="row" className="py-2 pr-4 font-semibold">
                      {names.get(row.code)}
                    </th>
                    <td className="py-2 pr-4 text-right tabular-nums">{row.muffaUnits || "–"}</td>
                    <td className="py-2 text-muted-ink">
                      {row.muffaCities.map((city) => city.city).join(", ") || "–"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section id="figures" title={labels.figures_title} intro={typeset(labels.figures_intro)}>
        <div className="border-t-2 border-ink">
          {IMPACT_PROJECTS.map((project) => {
            const asOf = IMPACT_DATES[project.slug]?.[locale]
            const photo = IMPACT_PHOTOS[project.slug]
            return (
              <article
                key={project.slug}
                id={project.slug}
                aria-labelledby={`${project.slug}-title`}
                className="grid scroll-mt-28 gap-8 border-b border-line py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
              >
                {photo && (
                  <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-line sm:aspect-[2/1] lg:col-span-4 lg:aspect-[4/3]">
                    <Image
                      src={photo.src}
                      alt={photo.alt[locale]}
                      fill
                      sizes="(min-width: 1024px) 380px, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}

                <div className={photo ? "lg:col-span-8" : "lg:col-span-12"}>
                  <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 id={`${project.slug}-title`} className="text-3xl md:text-4xl">
                        {projectName(project, locale)}
                      </h3>
                      {project.fullName && <p className="mt-1 text-muted-ink">{project.fullName[locale]}</p>}
                      {asOf && (
                        <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-brand-deep">
                          <span aria-hidden="true" className="size-2 rotate-45 bg-heart" />
                          {asOf}
                        </p>
                      )}
                    </div>
                    <Link
                      href={href(locale, "projects", project.slug)}
                      className="shrink-0 font-semibold text-heart-ink underline underline-offset-4 hover:no-underline sm:mt-2"
                    >
                      {labels.see_project.replace("{name}", projectName(project, locale))}
                    </Link>
                  </header>

                  <dl className="mt-8 grid gap-5 sm:grid-cols-3 sm:gap-8">
                    {project.figures.map((figure) => (
                      <div
                        key={figure.label.en}
                        className="flex items-baseline gap-4 sm:flex-col sm:gap-0 sm:border-l-2 sm:border-heart sm:pl-5"
                      >
                        <dt className="order-2 text-base sm:mt-3">{figure.label[locale]}</dt>
                        <dd className="order-1 min-w-32 shrink-0 text-3xl leading-none font-bold tracking-[-0.02em] text-brand tabular-nums sm:min-w-0 md:text-5xl">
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
                  <p className="mt-8 text-sm text-muted-ink">{typeset(project.figuresSource[locale])}</p>
                </div>
              </article>
            )
          })}
        </div>
      </Section>
    </>
  )
}
