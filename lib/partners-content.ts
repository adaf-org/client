import type { Locale } from "@/lib/i18n"
import { FLAGSHIP, KEY_FIGURES, type KeyFigure } from "@/lib/home-content"
import { MUFFA } from "@/lib/muffa"

type Text = Record<Locale, string>

/**
 * Details shown with each network on the Partners page, beyond what the CMS
 * holds today (name, logo, description). Shaped like a future Strapi
 * component on the partner product, keyed by the CMS tab label.
 * Figures reuse ADAF's deck figures (lib/home-content.ts) so they never drift.
 */
export interface NetworkDetails {
  fullName: Text
  figures: KeyFigure[]
  financialServices?: Record<Locale, string[]>
  nonFinancialServices?: Record<Locale, string[]>
  motto?: Text
  /** Its page in the projects catalogue (lib/projects.ts). */
  projectSlug?: string
}

const [, mc2Count, mc2People] = KEY_FIGURES

export const NETWORK_DETAILS: Record<string, NetworkDetails> = {
  MUFFA: {
    fullName: { fr: "Mutuelles Financières des Femmes Africaines", en: MUFFA.name.en },
    figures: FLAGSHIP.figures,
    financialServices: MUFFA.financialServices,
    nonFinancialServices: MUFFA.nonFinancialServices,
    motto: MUFFA.motto,
    projectSlug: "muffa",
  },
  MC2: {
    projectSlug: "mc2",
    fullName: { fr: "Mutuelles Communautaires de Croissance", en: "Community Growth Mutuals" },
    figures: [
      { ...mc2Count, label: { fr: "MC² dans les 10 régions (fin 2019)", en: "MC² in all 10 regions (end of 2019)" } },
      { ...mc2People, label: { fr: "personnes touchées (fin 2019)", en: "people reached (end of 2019)" } },
    ],
  },
}

/** The details for a CMS network name ("MUFFA", "MC2", "MC²"…), if any. */
export function networkDetails(name: string): NetworkDetails | undefined {
  return NETWORK_DETAILS[name.replace("²", "2").trim().toUpperCase()]
}

export type PartnerGroup = "financial" | "academic"

/**
 * What the Partners page says about each institutional partner (the CMS holds
 * only their name and logo). Keep to sourced facts: ADAF's own deck (Aug 2026)
 * or the partner's site. A partner with no description simply shows none until
 * ADAF sends its 2-3 lines (list of elements, row 12).
 */
export interface PartnerProfile {
  group: PartnerGroup
  kind: Text
  description?: Text
  website?: string
}

export const PARTNER_PROFILES: Record<string, PartnerProfile> = {
  "afriland first bank": {
    group: "financial",
    kind: { fr: "Banque", en: "Bank" },
    // ADAF deck, slides 11: sponsor of the MC² and MUFFA networks.
    description: {
      fr: "Parraine les réseaux MC² et MUFFA, que l'ADAF accompagne sur le plan technique.",
      en: "Sponsors the MC² and MUFFA networks, to which ADAF provides technical assistance.",
    },
    website: "https://www.afrilandfirstbank.com",
  },
  "mufid union": {
    group: "financial",
    kind: { fr: "Microfinance", en: "Microfinance" },
    // mufidunion.com, "À propos".
    description: {
      fr: "Union des Mutuelles Financières de Développement (MUFID) : plus d'une centaine de mutuelles dans les dix régions du Cameroun, la première ouverte à Baham en 1992.",
      en: "Union of the Development Financial Mutuals (MUFID): over a hundred mutuals across Cameroon's ten regions, the first opened in Baham in 1992.",
    },
    website: "https://mufidunion.com",
  },
  "saar assurance": {
    group: "financial",
    kind: { fr: "Assurance", en: "Insurance" },
    website: "https://saar-assurances.com",
  },
  "pkfokam institute of excellence": {
    group: "academic",
    kind: { fr: "Enseignement supérieur", en: "Higher education" },
    // ADAF deck, slide 9 (Technologie et Éducation).
    description: {
      fr: "Formation et recherche en ingénierie, en management et en développement.",
      en: "Training and research in engineering, management and development.",
    },
    website: "https://pkfinstitute.com",
  },
  "université de yaoundé": {
    group: "academic",
    kind: { fr: "Université", en: "University" },
    // The CMS logo is Université de Yaoundé II (Soa).
    website: "https://site.univ-yaounde2.org",
  },
  "henan university of science & technology": {
    group: "academic",
    kind: { fr: "Université, Chine", en: "University, China" },
    website: "https://www.haust.edu.cn",
  },
}

/** The profile for a CMS partner name, matched without case or stray spaces. */
export function partnerProfile(name: string): PartnerProfile | undefined {
  return PARTNER_PROFILES[name.trim().toLowerCase()]
}
