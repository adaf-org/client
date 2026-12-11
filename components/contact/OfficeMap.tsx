"use client"

import dynamic from "next/dynamic"
import { useMemo } from "react"
import type { MapAgency } from "@/components/projects/AgencyMap"

// Leaflet reads `window` when imported: load it in the browser only.
const LeafletMap = dynamic(() => import("@/components/projects/LeafletMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-mist motion-reduce:animate-none" />,
})

const FOCUS = [0]
const noop = () => {}

/** ADAF's office on an OpenStreetMap map, its label open. */
export function OfficeMap({
  address,
  position,
  label,
  regionLabel,
}: Readonly<{ address: string; position: [number, number]; label: string; regionLabel: string }>) {
  const agencies = useMemo<MapAgency[]>(
    () => [{ name: "ADAF", city: "Yaoundé", kind: "siege", address, phones: [], email: "", position }],
    [address, position],
  )
  const labels = useMemo(() => ({ region: regionLabel, headOffice: label, branch: label }), [regionLabel, label])

  return <LeafletMap agencies={agencies} focus={FOCUS} selected={0} onSelect={noop} labels={labels} pointZoom={16} />
}
