"use client"

import "leaflet/dist/leaflet.css"
import L from "leaflet"
import { useEffect, useRef } from "react"
import type { MapAgency } from "./AgencyMap"

interface LeafletMapProps {
  agencies: MapAgency[]
  /** Agencies to frame (a town, or the whole network). */
  focus: number[]
  selected: number | null
  onSelect: (index: number) => void
  labels: { region: string; headOffice: string; branch: string }
  /** Zoom when framing a single place. */
  pointZoom?: number
}

const RED = "#c1121f"

/** Popup content built as DOM nodes: agency data is never parsed as HTML. */
function popupContent(agency: MapAgency, labels: LeafletMapProps["labels"]): HTMLElement {
  const root = document.createElement("div")
  const title = document.createElement("strong")
  title.textContent = agency.name
  const kind = document.createElement("div")
  kind.textContent = `${agency.kind === "siege" ? labels.headOffice : labels.branch}, ${agency.city}`
  const address = document.createElement("div")
  address.textContent = agency.address
  root.append(title, kind, address)
  return root
}

/** The Leaflet map itself; loaded only in the browser (see AgencyMap). */
export default function LeafletMap({
  agencies,
  focus,
  selected,
  onSelect,
  labels,
  pointZoom = 14,
}: Readonly<LeafletMapProps>) {
  const container = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const markers = useRef<L.CircleMarker[]>([])
  const onSelectRef = useRef(onSelect)

  const selectedRef = useRef(selected)

  useEffect(() => {
    onSelectRef.current = onSelect
    selectedRef.current = selected
  }, [onSelect, selected])

  // Create the map once.
  useEffect(() => {
    if (!container.current) return
    const instance = L.map(container.current, { scrollWheelZoom: false })
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(instance)

    markers.current = agencies.map((agency, index) =>
      L.circleMarker(agency.position, {
        radius: agency.kind === "siege" ? 9 : 7,
        color: "#ffffff",
        weight: 2,
        fillColor: RED,
        fillOpacity: 0.9,
      })
        .bindPopup(popupContent(agency, labels), { maxWidth: 220, autoPanPaddingTopLeft: [56, 16] })
        .bindTooltip(agency.name)
        .on("click", () => onSelectRef.current(index))
        .addTo(instance),
    )
    if (agencies.length === 1) instance.setView(agencies[0].position, pointZoom)
    else instance.fitBounds(L.latLngBounds(agencies.map((a) => a.position)), { padding: [32, 32] })
    map.current = instance

    return () => {
      // Finish any pan or fly first: an animation ending on a removed map throws.
      instance.stop()
      instance.remove()
      map.current = null
    }
    // pointZoom only sets the first view: the map is not rebuilt when it changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [agencies, labels])

  // Frame a town or the whole network.
  useEffect(() => {
    const instance = map.current
    if (!instance || !focus.length) return
    const points = focus.map((index) => agencies[index].position)
    // Reopen the selected popup once the map has stopped, so it can pan clear of the zoom buttons.
    const reopen = () => {
      const index = selectedRef.current
      if (index === null || !focus.includes(index)) return
      markers.current[index]?.closePopup().openPopup()
    }
    instance.once("moveend", reopen)
    if (points.length === 1) instance.flyTo(points[0], pointZoom, { duration: 0.6 })
    else instance.flyToBounds(L.latLngBounds(points), { padding: [32, 32], duration: 0.6, maxZoom: 14 })
    return () => {
      instance.off("moveend", reopen)
    }
  }, [focus, agencies, pointZoom])

  // Highlight the selected agency and open its popup.
  useEffect(() => {
    markers.current.forEach((marker, index) => {
      const base = agencies[index].kind === "siege" ? 9 : 7
      marker.setStyle({ radius: index === selected ? base + 4 : base, weight: index === selected ? 3 : 2 })
    })
    if (selected !== null) markers.current[selected]?.openPopup()
  }, [selected, agencies])

  return <div ref={container} role="region" aria-label={labels.region} className="h-full w-full" />
}
