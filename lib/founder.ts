import type { Locale } from "@/lib/i18n"
import type { ImageAsset } from "@/types"

/** Source and licence of a freely licensed photo (kept for the record, not shown). */
export interface PhotoCredit {
  author: string
  license: string
  licenseUrl: string
  sourceUrl: string
}

/**
 * ADAF's founder, shown on the About page: photo, short biography and quote,
 * nothing else (ADAF's choice). The quote lives in dictionaries/<locale>.json
 * (about.founder_quote).
 *
 * Photo: Wikimedia Commons, CC BY-SA 4.0, cropped to 4:5 and resized in
 * public/images/founder/. The licence asks for a credit, which the site does
 * not show (ADAF's choice, 2026-12-11): replace it with ADAF's own portrait
 * when they send one.
 * Biography: written from public sources (French Wikipedia, ADAF's deck), to be
 * checked by ADAF.
 */
export const FOUNDER: {
  name: string
  initials: string
  photo: (ImageAsset & { credit?: PhotoCredit }) | null
  bio: Record<Locale, string | null>
} = {
  name: "Dr Paul K. Fokam",
  initials: "PKF",
  photo: {
    url: "/images/founder/paul-k-fokam.jpg",
    alt: null,
    credit: {
      author: "Gilles.papy",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Paul_K._FOKAM.jpg",
    },
  },
  bio: {
    fr:
      "Né en 1948 à Baham, dans l'Ouest du Cameroun, Paul K. Fokam est docteur en sciences de gestion de l'université de Bordeaux. " +
      "Banquier et entrepreneur, il fonde en 1986 la banque qui deviendra Afriland First Bank, puis crée l'ADAF en 1992 et conçoit " +
      "le modèle des Mutuelles communautaires de croissance (MC²), dont la première unité voit le jour la même année. " +
      "Il a également fondé le PKFokam Institute of Excellence, consacré à la formation des jeunes talents africains.",
    en:
      "Born in 1948 in Baham, in western Cameroon, Paul K. Fokam holds a doctorate in management science from the University of Bordeaux. " +
      "A banker and entrepreneur, he founded in 1986 the bank that became Afriland First Bank, then created ADAF in 1992 and designed " +
      "the Mutuelles Communautaires de Croissance (MC²) model, whose first unit opened that same year. " +
      "He also founded the PKFokam Institute of Excellence, dedicated to training young African talent.",
  },
}
