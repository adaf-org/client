import type { Locale } from "@/lib/i18n"

type Text = Record<Locale, string>

export const MAGAZINE_TITLE = "Le Défi du Pauvre"

export interface MagazineIssue {
  number: number
  date: Text
  /** What the cover leads with, in a sentence. */
  headline: Text
  cover: { src: string; width: number; height: number; alt: Text }
  /** The projects this issue reports on that have a page on the site. */
  projects: string[]
}

/**
 * The issues ADAF has given us so far, newest first, their covers scanned from
 * print. The PDFs, other covers and sharper scans are still to come from ADAF.
 */
export const ISSUES: MagazineIssue[] = [
  {
    number: 29,
    date: { fr: "Octobre 2017", en: "October 2017" },
    headline: {
      fr: "La MC² de Loum et son nouveau siège, et la tournée des MC² dans cinq villes.",
      en: "The Loum MC² and its new head office, and the MC² tour of five cities.",
    },
    cover: {
      src: "/images/news/defi-du-pauvre-29.jpg",
      width: 1000,
      height: 1414,
      alt: {
        fr: "Couverture du Défi du Pauvre n° 29 : l'immeuble siège de la MC² de Loum, sous le titre « Vecteur de développement du Moungo », et une photo de groupe des responsables des MC² réunis en colloque",
        en: "Cover of Le Défi du Pauvre no. 29: the Loum MC² head office, under the headline “Vecteur de développement du Moungo” (driving development in the Moungo), and a group photo of MC² leaders at a meeting",
      },
    },
    projects: ["mc2", "formation-agents", "agropole-adenso"],
  },
  {
    number: 28,
    date: { fr: "Août 2017", en: "August 2017" },
    headline: {
      fr: "Édition spéciale : le bilan de dix ans du PAD-MC²/MUFFA.",
      en: "Special issue: ten years of PAD-MC²/MUFFA.",
    },
    cover: {
      src: "/images/news/defi-du-pauvre-28.jpg",
      width: 1000,
      height: 1450,
      alt: {
        fr: "Couverture du Défi du Pauvre n° 28, édition spéciale : « Bilan d'une décennie au service du développement rural et agricole », avec des photos d'une pépinière de palmiers à huile, de bovins et de paniers de tomates",
        en: "Cover of Le Défi du Pauvre no. 28, special issue: “Bilan d'une décennie au service du développement rural et agricole” (ten years serving rural and agricultural development), with photos of an oil palm nursery, cattle and baskets of tomatoes",
      },
    },
    projects: ["pad-mc2-muffa", "febo"],
  },
  {
    number: 22,
    date: { fr: "Septembre 2015", en: "September 2015" },
    headline: {
      fr: "L'impôt sur les sociétés pour les EMF de 1re catégorie, et la MC² de Bahouan dix ans après.",
      en: "Corporate tax for category 1 microfinance institutions, and the Bahouan MC² ten years on.",
    },
    cover: {
      src: "/images/news/defi-du-pauvre-22.jpg",
      width: 1000,
      height: 1414,
      alt: {
        fr: "Couverture du Défi du Pauvre n° 22 : des ciseaux coupent le mot « TAXES », sous le titre « Fiscalité incitative ou fiscalité asphyxiante ? », avec une photo de la MC² de Bahouan pour ses dix ans",
        en: "Cover of Le Défi du Pauvre no. 22: scissors cutting the word “TAXES”, under the headline “Fiscalité incitative ou fiscalité asphyxiante ?” (incentive or stifling taxation?), with a photo of the Bahouan MC² at ten years",
      },
    },
    projects: ["muffa", "formation-agents"],
  },
]
