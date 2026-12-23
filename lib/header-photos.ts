import type { Locale } from "@/lib/i18n"

/**
 * Header photos of the À propos and Partenaires pages, kept in the repo
 * instead of the CMS ones (old article photos also shown on the news). From
 * Unsplash (free licence); sources kept for the record, not shown on the site.
 */
export interface HeaderPhoto {
  src: string
  alt: Record<Locale, string>
  sourceUrl: string
}

export const ABOUT_HEADER_PHOTO: HeaderPhoto = {
  src: "/images/about/header.jpg",
  alt: {
    fr: "Des anciens en boubous brodés et bonnets, réunis en plein air",
    en: "Elders in embroidered robes and caps, gathered outdoors",
  },
  sourceUrl: "https://unsplash.com/photos/5CMkSFESMvM",
}

export const PARTNERS_HEADER_PHOTO: HeaderPhoto = {
  src: "/images/partners/header.jpg",
  alt: {
    fr: "Une poignée de main entre deux personnes",
    en: "Two people shaking hands",
  },
  sourceUrl: "https://unsplash.com/photos/AF3wuqIUKQI",
}
