import type { Locale } from "@/lib/i18n"

/**
 * Photos of the S'engager page (not in the CMS). Files live in
 * public/images/engage/. All free photos from Magnific; author and source are
 * kept for the record, not shown on the site.
 */
const MAGNIFIC = "https://www.magnific.com/free-photo/"

export interface EngagePhoto {
  src: string
  author: string
  sourceUrl: string
}

/** Under the page title: a woman farmer in a work apron smiling in her cassava field, on the right. */
export const ENGAGE_HEADER_PHOTO: EngagePhoto & { alt: Record<Locale, string>; position: string } = {
  src: "/images/engage/header.jpg",
  // She stands right of centre, face high: keep her in frame on wide and narrow screens.
  position: "72% 15%",
  alt: {
    fr: "Une agricultrice en tablier sourit dans son champ de manioc, un panier à la main",
    en: "A woman farmer in a work apron smiles in her cassava field, basket in hand",
  },
  author: "Magnific",
  sourceUrl: `${MAGNIFIC}countryside-worker-out-field_11290757.htm`,
}

/**
 * One photo per way to act (decorative: the card's title says what it is).
 * Keyed like `engage.ways` in the dictionaries.
 */
export const WAY_PHOTOS: Record<"partnership" | "volunteering" | "work", EngagePhoto> = {
  // A woman hands a basket of harvest to a farmer in a maize field
  partnership: {
    src: "/images/engage/partnership.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}countryside-workers-together-field_11290770.htm`,
  },
  // Young people laughing together around a stone table outdoors
  volunteering: {
    src: "/images/engage/volunteering.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}medium-shot-happy-friends-having-lunch_30591868.htm`,
  },
  // Two women talking in the field, one in a work apron
  work: {
    src: "/images/engage/work.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}countryside-women-discussing-out-field_11290742.htm`,
  },
}

/** Beside the proposal form (decorative): a farmer smiling on the phone in her field. */
export const ENGAGE_FORM_PHOTO: EngagePhoto = {
  src: "/images/engage/write.jpg",
  author: "wirestock",
  sourceUrl: `${MAGNIFIC}cheerful-african-farmer-talking-phone-while-working-field_27737957.htm`,
}
