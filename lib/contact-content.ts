import type { Locale } from "@/lib/i18n"

/**
 * Contact page content not in the CMS yet, shaped for a future Strapi field
 * on the global "footer" component.
 *
 * ADAF is not on OpenStreetMap: the office is placed at the World Bank
 * office it faces on the Nouvelle route Bastos, Yaoundé (OpenStreetMap,
 * 2026-12-11), so the marker is a few dozen metres off at most.
 */
export const ADAF_OFFICE_POSITION: [lat: number, lng: number] = [3.88779, 11.50679]

/**
 * Photo under the page title: a street in Yaoundé, where ADAF's office is.
 * Unsplash (free licence); the source is kept for the record, not shown.
 */
export const CONTACT_PHOTO: { src: string; alt: Record<Locale, string>; sourceUrl: string } = {
  src: "/images/contact/yaounde.jpg",
  alt: {
    fr: "Un carrefour de Yaoundé, ses taxis jaunes et les collines de la ville",
    en: "A roundabout in Yaoundé, with yellow taxis and the city's hills",
  },
  sourceUrl: "https://unsplash.com/photos/xppHOgQBNwU",
}

/** Beside the contact form (decorative): a young woman writing at her laptop. Unsplash. */
export const FORM_PHOTO = {
  src: "/images/contact/write.jpg",
  sourceUrl: "https://unsplash.com/photos/RMK8Lt3Ac2s",
}
