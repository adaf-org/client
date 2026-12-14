"use client"

import dynamic from "next/dynamic"
import { useMemo, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { prefersStill } from "@/lib/data-saver"

export interface MapAgency {
  name: string
  city: string
  kind: "siege" | "guichet"
  address: string
  phones: string[]
  email: string
  position: [number, number]
}

export interface AgencyMapLabels {
  region: string
  allCities: string
  showOnMap: string
  headOffice: string
  branch: string
  phone: string
  email: string
  approxNote: string
}

// Leaflet reads `window` when imported: load it in the browser only.
const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-mist motion-reduce:animate-none" />,
})

/** "+237 699 50 57 19" → "tel:+237699505719". */
const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`

/**
 * Agencies on an OpenStreetMap map, beside the same agencies as a list. The
 * list is the accessible way in (map markers are not keyboard targets):
 * choosing a town frames it on the map, choosing an agency flies to it.
 */
export function AgencyMap({ agencies, labels }: Readonly<{ agencies: MapAgency[]; labels: AgencyMapLabels }>) {
  const cities = useMemo(() => [...new Set(agencies.map((a) => a.city))], [agencies])
  const [city, setCity] = useState<string | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [focus, setFocus] = useState<number[]>([])

  const visible = agencies
    .map((agency, index) => ({ agency, index }))
    .filter(({ agency }) => !city || agency.city === city)

  const chooseCity = (next: string | null) => {
    setCity(next)
    setSelected(null)
    setFocus(agencies.flatMap((a, i) => (!next || a.city === next ? [i] : [])))
  }

  const mapBox = useRef<HTMLDivElement>(null)

  const chooseAgency = (index: number) => {
    setSelected(index)
    setFocus([index])
    // On small screens the map sits above the list: bring it back into view.
    const reduce = prefersStill()
    mapBox.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" })
  }

  const mapLabels = useMemo(
    () => ({ region: labels.region, headOffice: labels.headOffice, branch: labels.branch }),
    [labels.region, labels.headOffice, labels.branch],
  )

  return (
    <div>
      <div role="group" aria-label={labels.region} className="flex flex-wrap gap-2">
        {[null, ...cities].map((name) => (
          <button
            key={name ?? "all"}
            type="button"
            aria-pressed={city === name}
            onClick={() => chooseCity(name)}
            className={cn(
              "min-h-11 rounded-full border-2 px-4 text-sm font-semibold transition-colors",
              city === name
                ? "border-heart-ink bg-heart-ink text-white"
                : "border-line bg-white text-ink hover:border-heart-ink",
            )}
          >
            {name ?? labels.allCities}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-12">
        <div
          ref={mapBox}
          className="relative isolate z-0 scroll-mt-24 h-80 overflow-hidden rounded-lg ring-1 ring-line md:col-span-7 md:h-[34rem]"
        >
          <LeafletMap agencies={agencies} focus={focus} selected={selected} onSelect={setSelected} labels={mapLabels} />
        </div>

        <ul className="space-y-3 md:col-span-5 scrollbar-brand md:max-h-[34rem] md:overflow-y-auto md:pr-3">
          {visible.map(({ agency, index }) => (
            <li
              key={agency.email + agency.name}
              className={cn("rounded-lg bg-white p-4 ring-1 ring-line", index === selected && "ring-2 ring-heart-ink")}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg leading-snug">{agency.name}</h3>
                <span className="shrink-0 rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-heart-ink">
                  {agency.kind === "siege" ? labels.headOffice : labels.branch}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-ink">
                {agency.address}, {agency.city}
              </p>
              <dl className="mt-3 space-y-1 text-sm">
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold">{labels.phone}</dt>
                  <dd className="flex flex-wrap gap-x-3">
                    {agency.phones.map((phone) => (
                      <a
                        key={phone}
                        href={telHref(phone)}
                        className="text-heart-ink underline underline-offset-2 hover:text-brand"
                      >
                        {phone}
                      </a>
                    ))}
                  </dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold">{labels.email}</dt>
                  <dd>
                    <a
                      href={`mailto:${agency.email}`}
                      className="break-all text-heart-ink underline underline-offset-2 hover:text-brand"
                    >
                      {agency.email}
                    </a>
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => chooseAgency(index)}
                className="mt-3 min-h-11 text-sm font-semibold text-heart-ink underline underline-offset-4 hover:text-brand"
              >
                {labels.showOnMap}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 text-sm text-muted-ink">{labels.approxNote}</p>
    </div>
  )
}
