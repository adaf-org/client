import type { Locale } from "@/lib/i18n"

/**
 * Photo of the Actualités page header (not in the CMS). From Unsplash (free
 * licence); author and source are kept for the record, not shown on the site.
 */
export const NEWS_HEADER_PHOTO: {
  src: string
  alt: Record<Locale, string>
  /** Focus of the crop: keeps the faces in the wide header. */
  position: string
  author: string
  sourceUrl: string
} = {
  src: "/images/news/header.jpg",
  alt: {
    fr: "Deux jeunes femmes attentives dans le public d'une conférence",
    en: "Two young women listening in a conference audience",
  },
  position: "center 20%",
  author: "Lisa Marie Theck",
  sourceUrl: "https://unsplash.com/photos/sGZHWfZunqA",
}
