import { REGIONS, type RegionCode } from "@/lib/cameroon-regions"
import type { Locale } from "@/lib/i18n"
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

/** Date the headline figures refer to, per programme (deck); none is given for MITFUND. */
export const IMPACT_DATES: Partial<Record<string, Record<Locale, string>>> = {
  muffa: { fr: "Au 31 décembre 2025", en: "At 31 December 2025" },
  mc2: { fr: "Fin 2019", en: "End of 2019" },
}

export interface ImpactPhoto {
  src: string
  alt: Record<Locale, string>
  /** Kept for the record (Unsplash or Magnific free licence); not shown on the site. */
  sourceUrl: string
}

const UNSPLASH = "https://unsplash.com/photos/"

/** Page header photo. */
export const IMPACT_HEADER_PHOTO: ImpactPhoto = {
  src: "/images/impact/header.jpg",
  alt: {
    fr: "Un groupe de femmes en pagnes colorés, réunies devant un abri au toit de tôle",
    en: "A group of women in colourful wrappers, gathered in front of a tin-roofed shelter",
  },
  sourceUrl: `${UNSPLASH}SPS796v4KmM`,
}

/** One photo per programme row, none shown elsewhere on the site. */
export const IMPACT_PHOTOS: Partial<Record<string, ImpactPhoto>> = {
  muffa: {
    src: "/images/impact/muffa.jpg",
    alt: {
      fr: "Au marché, une commerçante montre un paiement sur son téléphone à une cliente",
      en: "At the market, a trader shows a customer a payment on her phone",
    },
    sourceUrl: "https://www.magnific.com/free-photo/shallow-focus-african-female-seller-showing-content-phone-customer-market_14191815.htm",
  },
  mc2: {
    src: "/images/impact/mc2.jpg",
    alt: {
      fr: "Au marché, un commerçant souriant effectue une opération sur son téléphone",
      en: "At the market, a smiling trader makes a transaction on his phone",
    },
    sourceUrl: "https://www.magnific.com/free-photo/medium-shot-smiley-man-with-smartphone_11241150.htm",
  },
  mitfund: {
    src: "/images/impact/mitfund.jpg",
    alt: {
      fr: "Une cliente règle par carte sur un terminal de paiement que lui tend un conseiller",
      en: "A client pays by card on a payment terminal held out by an adviser",
    },
    sourceUrl: "https://www.magnific.com/free-photo/guest-does-nfc-payment-pos_136129652.htm",
  },
}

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
