import { CAMEROON_VIEWBOX, REGIONS, projectPoint } from "@/lib/cameroon-regions"
import type { RegionPresence } from "@/lib/impact"
import type { Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

interface RegionMapProps {
  locale: Locale
  presence: RegionPresence[]
  /** Accessible name of a region link, e.g. "Centre: 7 MUFFA units". */
  regionLabel: (name: string, units: number) => string
  title: string
}

/** Cities whose label goes under the marker, so it stays inside the map and clear of a neighbour. */
const LABEL_BELOW = new Set(["Buea"])

/** Room around the country for labels near the edge. */
const PAD = 12

/**
 * Cameroon's regions, server-rendered: regions with MUFFA units in brand red,
 * the others in the MC² tint, one marker per MUFFA city. Each region links to
 * its row in the table beside the map, so it works without JavaScript.
 */
export function RegionMap({ locale, presence, regionLabel, title }: Readonly<RegionMapProps>) {
  const byCode = new Map(presence.map((entry) => [entry.code, entry]))
  const cities = presence.flatMap((entry) => entry.muffaCities)

  return (
    <svg
      viewBox={`${-PAD} ${-PAD} ${CAMEROON_VIEWBOX.width + 2 * PAD} ${CAMEROON_VIEWBOX.height + 2 * PAD}`}
      className="h-auto w-full"
      role="group"
      aria-label={title}
    >
      {REGIONS.map((region) => {
        const units = byCode.get(region.code)?.muffaUnits ?? 0
        const label = regionLabel(region.name[locale], units)
        return (
          <a key={region.code} href={`#region-${region.code}`} aria-label={label} className="group outline-none">
            <title>{label}</title>
            <path
              d={region.path}
              className={cn(
                "stroke-white stroke-[1.5] transition-colors group-focus-visible:stroke-ink group-focus-visible:stroke-[4] motion-reduce:transition-none",
                units > 0 ? "fill-brand group-hover:fill-brand-deep" : "fill-brand-200 group-hover:fill-[#f5b8be]",
              )}
            />
          </a>
        )
      })}
      <g aria-hidden="true" className="pointer-events-none">
        {cities.map((city) => {
          const [x, y] = projectPoint(...city.position)
          const below = LABEL_BELOW.has(city.city)
          return (
            <g key={city.city}>
              <circle cx={x} cy={y} r={7} className="fill-white stroke-ink stroke-2" />
              <text
                x={below ? x : x + 12}
                y={below ? y + 26 : y + 5}
                textAnchor={below ? "middle" : "start"}
                className="fill-ink stroke-white stroke-[4] text-[15px] font-bold [paint-order:stroke] max-sm:hidden"
              >
                {`${city.city} (${city.units})`}
              </text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}
