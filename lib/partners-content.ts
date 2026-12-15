import type { Locale } from "@/lib/i18n"
import { FLAGSHIP, KEY_FIGURES, type KeyFigure } from "@/lib/home-content"
import { MUFFA } from "@/lib/muffa"

type Text = Record<Locale, string>

/**
 * Photo under the Partners page title, in place of the CMS one (a close-up of
 * village children): young people laughing together. Ufoma Ojo, Unsplash (free licence).
 */
export const PARTNERS_HEADER_PHOTO: { src: string; alt: Text; sourceUrl: string } = {
  src: "/images/partners/header.jpg",
  alt: {
    fr: "Un groupe de jeunes femmes et d'hommes rient ensemble devant un bâtiment moderne",
    en: "A group of young women and men laughing together outside a modern building",
  },
  sourceUrl: "https://unsplash.com/photos/qcv6ueSHzk0",
}

/**
 * Details shown with each network on the Partners page, beyond what the CMS
 * holds today (name, logo, description). Shaped like a future Strapi
 * component on the partner product, keyed by the CMS tab label.
 * Figures reuse ADAF's deck figures (lib/home-content.ts) so they never drift.
 */
export interface NetworkDetails {
  /** The expanded name, shown under the network's. None for MUFFA, known by its acronym. */
  fullName?: Text
  /** Shown in place of the CMS description (the CMS also feeds the live site). */
  description?: Text
  figures: KeyFigure[]
  financialServices?: Record<Locale, string[]>
  nonFinancialServices?: Record<Locale, string[]>
  motto?: Text
  /** Its page in the projects catalogue (lib/projects.ts). */
  projectSlug?: string
  /** The network's current logo, sent by ADAF (Dec 2026); shown in place of the CMS one. */
  logo?: string
}

const [, mc2Count, mc2People] = KEY_FIGURES

export const NETWORK_DETAILS: Record<string, NetworkDetails> = {
  MUFFA: {
    // The CMS text, corrected: MUFFA is a network of microfinance institutions (ADAF, Dec 2026).
    description: {
      fr: "Réseau d'établissements de microfinance de 1re catégorie créé en 1998 à l'initiative du Women Investment Club (WINC), la MUFFA-Cameroun est gérée par des femmes et sert les femmes à faibles revenus et du secteur informel. Avec l'assistance technique de l'ADAF et le parrainage d'Afriland First Bank, ses 15 unités dans 5 régions touchent 148 176 personnes.",
      en: "A network of first-category microfinance institutions founded in 1998 on the initiative of the Women Investment Club (WINC), MUFFA-Cameroon is run by women and serves low-income women and those in the informal sector. With technical assistance from ADAF and sponsorship from Afriland First Bank, its 15 units in 5 regions reach 148,176 people.",
    },
    figures: FLAGSHIP.figures,
    financialServices: MUFFA.financialServices,
    nonFinancialServices: MUFFA.nonFinancialServices,
    motto: MUFFA.motto,
    projectSlug: "muffa",
    logo: "/images/logos/muffa.png",
  },
  MC2: {
    // The CMS text, corrected: the MC² are rural development mutuals, not microbanks (ADAF, Dec 2026).
    description: {
      fr: "Mutuelles de développement rural créées et gérées par les populations locales, les MC² ont été développées avec l'assistance technique de l'ADAF et le parrainage d'Afriland First Bank. Fin 2019, le réseau comptait 125 MC² dans les 10 régions du Cameroun et touchait près de 3 millions de personnes.",
      en: "Rural development mutuals created and run by local communities, the MC² were developed with technical assistance from ADAF and sponsorship from Afriland First Bank. By the end of 2019, the network had 125 MC² across Cameroon's 10 regions, reaching nearly 3 million people.",
    },
    projectSlug: "mc2",
    logo: "/images/logos/mc2.png",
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
  /** Shown in place of the CMS name, when the CMS one is incomplete. */
  name?: Text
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
  "saar assurance": {
    group: "financial",
    kind: { fr: "Assurance", en: "Insurance" },
    // Its own site (saar-assurances.com/fr/group, read 15 Dec 2026).
    description: {
      fr: "La Société Africaine d'Assurances et de Réassurances, créée au Cameroun en 1990, dont le réseau couvre sept pays d'Afrique.",
      en: "The Société Africaine d'Assurances et de Réassurances, founded in Cameroon in 1990, with a network covering seven African countries.",
    },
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
    // The CMS names it "Université de Yaoundé"; ADAF's partner is Yaoundé II (Soa), whose logo the CMS holds.
    name: { fr: "Université de Yaoundé II", en: "University of Yaoundé II" },
    kind: { fr: "Université", en: "University" },
    // ADAF (15 Dec 2026): a partner in education and research. Its own site (site.univ-yaounde2.org)
    // calls it the "Technopole des Sciences Sociales et de l'Innovation Technologique", in Soa.
    description: {
      fr: "Basée à Soa, près de Yaoundé, cette technopole des sciences sociales et de l'innovation technologique est partenaire de l'ADAF pour l'enseignement et la recherche.",
      en: "Based in Soa, near Yaoundé, this hub for the social sciences and technological innovation is ADAF's partner in education and research.",
    },
    website: "https://site.univ-yaounde2.org",
  },
  "henan university of science & technology": {
    group: "academic",
    kind: { fr: "Université, Chine", en: "University, China" },
    // Its own profile (haust.edu.cn/xxgk/kdjj.htm, read 15 Dec 2026): founded 1952, strong in engineering, 50,600+ students.
    description: {
      fr: "Université pluridisciplinaire de Luoyang, dans la province du Henan, fondée en 1952 et réputée pour ses formations d'ingénieurs ; plus de 50 000 étudiants.",
      en: "A comprehensive university in Luoyang, Henan Province, founded in 1952 and known for engineering, with more than 50,000 students.",
    },
    website: "https://www.haust.edu.cn",
  },
}

/**
 * Names the CMS lists as partners that are not ADAF's partners (ADAF, Dec 2026).
 * Hidden here so the live site, which reads the same CMS, is not changed.
 */
const NOT_PARTNERS = new Set(["mufid union"])

/** Whether a CMS partner name is shown on the Partners page. */
export function isListedPartner(name: string): boolean {
  return !NOT_PARTNERS.has(name.trim().toLowerCase())
}

/** Lower case, no accents or stray spaces: "University Of Yaoundé " → "university of yaounde". */
function profileKey(name: string): string {
  return name.normalize("NFD").replace(/\p{Diacritic}/gu, "").trim().toLowerCase()
}

/** The same partner under its name in another CMS locale (English CMS: "University Of Yaounde"). */
const PROFILE_ALIASES: Record<string, string> = {
  "university of yaounde": "universite de yaounde",
}

const PROFILES_BY_KEY = new Map(Object.entries(PARTNER_PROFILES).map(([name, profile]) => [profileKey(name), profile]))

/** The profile for a CMS partner name, in either locale, matched without case, accents or stray spaces. */
export function partnerProfile(name: string): PartnerProfile | undefined {
  const key = profileKey(name)
  return PROFILES_BY_KEY.get(PROFILE_ALIASES[key] ?? key)
}
