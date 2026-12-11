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
