import type { Locale } from "@/lib/i18n"

/**
 * Photos of the Faire un don page (not in the CMS). From Unsplash (free
 * licence); author and source are kept for the record, not shown on the site.
 */
export interface DonatePhoto {
  src: string
  /** Empty for a decorative photo. */
  alt: Record<Locale, string>
  /** Focus of the crop (CSS object-position). */
  position: string
  author: string
  sourceUrl: string
}

/** Header: two young people paying from their phones, in Lagos. */
export const DONATE_HEADER_PHOTO: DonatePhoto = {
  src: "/images/donate/header.jpg",
  alt: {
    fr: "Dans une rue, deux jeunes gens sourient en effectuant un paiement sur leur téléphone",
    en: "In a street, two young people smile as they make a payment on their phones",
  },
  position: "center 40%",
  author: "Francis Odeyemi",
  sourceUrl: "https://unsplash.com/photos/O8SpYxOFnK8",
}

/** Behind "Après votre don" (decorative): a woman at her laptop in a bright office. */
export const DONATE_AFTER_PHOTO: DonatePhoto = {
  src: "/images/donate/after.jpg",
  alt: { fr: "", en: "" },
  position: "center",
  author: "Vitaly Gariev",
  sourceUrl: "https://unsplash.com/photos/ikUq4DXvB10",
}
