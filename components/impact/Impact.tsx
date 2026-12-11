import Link from "next/link"
import { FigureGrid } from "@/components/ds/FigureGrid"
import { PageHeader } from "@/components/ds/PageHeader"
import { Section } from "@/components/ds/Section"
import { REGIONS } from "@/lib/cameroon-regions"
import type { Dictionary } from "@/lib/dictionaries"
import { IMPACT_PROJECTS, regionPresence } from "@/lib/impact"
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

      {IMPACT_PROJECTS.map((project, index) => (
        <Section
          key={project.slug}
          id={project.slug}
          tone={index % 2 === 0 ? "white" : "mist"}
          title={project.name}
          intro={project.fullName[locale]}
          aside={
            <Link
              href={href(locale, "projects", project.slug)}
              className="font-semibold text-heart-ink underline underline-offset-4 hover:no-underline"
            >
              {labels.see_project.replace("{name}", project.name)}
            </Link>
          }
        >
          <FigureGrid figures={project.figures} locale={locale} />
          <p className="mt-10 text-sm text-muted-ink">{typeset(project.figuresSource[locale])}</p>
        </Section>
      ))}
    </>
  )
}
