import type { Locale } from "@/lib/i18n"

/**
 * Photos of the S'engager page (not in the CMS). Files live in
 * public/images/engage/. All from Unsplash (free licence); author and source
 * are kept for the record, not shown on the site.
 */
export interface EngagePhoto {
  src: string
  author: string
  sourceUrl: string
}

/** Under the page title: young people working on their laptops at a workshop. */
export const ENGAGE_HEADER_PHOTO: EngagePhoto & { alt: Record<Locale, string> } = {
  src: "/images/engage/header.jpg",
  alt: {
    fr: "De jeunes participants échangent devant leurs ordinateurs lors d'un atelier",
    en: "Young participants talk over their laptops at a workshop",
  },
  author: "Stanley Masinde",
  sourceUrl: "https://unsplash.com/photos/XwsmcJrXa2I",
}

/**
 * One photo per way to act (decorative: the card's title says what it is).
 * Keyed like `engage.ways` in the dictionaries.
 */
export const WAY_PHOTOS: Record<"partnership" | "volunteering" | "work", EngagePhoto> = {
  // Three men in a meeting around a table, laptops open
  partnership: {
    src: "/images/engage/partnership.jpg",
    author: "UK Black Tech",
    sourceUrl: "https://unsplash.com/photos/YDEiseFR_Q8",
  },
  // A young woman leading a session in a meeting room
  volunteering: {
    src: "/images/engage/volunteering.jpg",
    author: "UK Black Tech",
    sourceUrl: "https://unsplash.com/photos/uZyE3w7khzw",
  },
  // A young woman smiling at her desk, a colleague behind her
  work: {
    src: "/images/engage/work.jpg",
    author: "The Standing Desk",
    sourceUrl: "https://unsplash.com/photos/U6RmGyT-aJ4",
  },
}

/** Beside the proposal form (decorative): a young woman smiling over her laptop on a bench outdoors. */
export const ENGAGE_FORM_PHOTO: EngagePhoto = {
  src: "/images/engage/write.jpg",
  author: "Iwaria Inc.",
  sourceUrl: "https://unsplash.com/photos/SESt1VL2D-w",
}
