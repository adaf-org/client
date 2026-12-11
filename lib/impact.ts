import { REGIONS, type RegionCode } from "@/lib/cameroon-regions"
import { MUFFA_AGENCIES } from "@/lib/muffa"
import { projectBySlug, type Project } from "@/lib/projects"

/**
 * Impact page data, built from what the site already holds: each project's
 * figures (lib/projects.ts, from ADAF's deck) and the MUFFA units
 * (lib/muffa.ts). Region-level MC² figures are not known yet (request list,
 * item 2 onwards): the map only says the network covered all 10 regions.
 */

/** Programmes shown, in this order. */
export const IMPACT_PROJECTS: Project[] = ["muffa", "mc2", "mitfund"]
  .map((slug) => projectBySlug(slug))
  .filter((project): project is Project => Boolean(project))

/** Region of each city that has a MUFFA unit. */
const CITY_REGION: Record<string, RegionCode> = {
  Yaoundé: "CM-CE",
  Douala: "CM-LT",
  Bafoussam: "CM-OU",
  Buea: "CM-SW",
  "Kyé-Ossi": "CM-SU",
}

export interface MuffaCity {
  city: string
  units: number
  /** Mean position of the city's units. */
  position: [lat: number, lng: number]
}

export interface RegionPresence {
  code: RegionCode
  muffaUnits: number
  muffaCities: MuffaCity[]
}

/** MUFFA units grouped by city, then by region; every region is listed. */
export function regionPresence(): RegionPresence[] {
  const cities = new Map<string, MuffaCity>()
  for (const agency of MUFFA_AGENCIES) {
    const city = cities.get(agency.city) ?? { city: agency.city, units: 0, position: [0, 0] }
    const [lat, lng] = city.position
    city.position = [
      (lat * city.units + agency.position[0]) / (city.units + 1),
      (lng * city.units + agency.position[1]) / (city.units + 1),
    ]
    city.units += 1
    cities.set(agency.city, city)
  }
  return REGIONS.map((region) => {
    const muffaCities = [...cities.values()].filter((city) => CITY_REGION[city.city] === region.code)
    return {
      code: region.code,
      muffaUnits: muffaCities.reduce((sum, city) => sum + city.units, 0),
      muffaCities: muffaCities.sort((a, b) => b.units - a.units),
    }
  })
}

/** Cities whose region is unknown: a unit added to lib/muffa.ts needs a CITY_REGION entry. */
export function unmappedCities(): string[] {
  return [...new Set(MUFFA_AGENCIES.map((agency) => agency.city))].filter((city) => !CITY_REGION[city])
}
