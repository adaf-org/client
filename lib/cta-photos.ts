import type { LegalKey } from "./legal-content"
import type { RouteKey } from "./routes"

/**
 * Photo of the closing call-to-action band, per page, so the same picture
 * does not follow the visitor across the site (the CMS has a single one).
 * Each is a photo that page does not already show. Author and source are
 * kept for the record (Magnific licence); they are not shown on the site.
 */
export interface CtaPhoto {
  src: string
  author: string
  sourceUrl: string
}

const MAGNIFIC = "https://www.magnific.com/free-photo/"

/**
 * Pages without the band (see components/global/HideOnContact.tsx): those
 * that hold a form, and Faire un don, which ends on its own next steps.
 */
export const NO_CTA_ROUTES = ["contact", "engage", "donate"] as const satisfies readonly RouteKey[]

/** Legal pages use the home page's photo. */
export const CTA_PHOTOS: Record<Exclude<RouteKey, "engage" | "donate" | LegalKey>, CtaPhoto> = {
  home: {
    src: "/images/cta/home.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}medium-shot-farmers-nature_19673430.htm`,
  },
  about: {
    src: "/images/cta/about.jpg",
    author: "Unsplash",
    sourceUrl: "https://unsplash.com/photos/m0DUL38R49Y",
  },
  projects: {
    src: "/images/cta/projects.jpg",
    author: "Unsplash",
    sourceUrl: "https://unsplash.com/photos/DTUFoTIhzgU",
  },
  impact: {
    src: "/images/home/insight-3.jpg",
    author: "wirestock",
    sourceUrl: `${MAGNIFIC}african-farmer-taking-notes-farm_30222027.htm`,
  },
  partners: {
    src: "/images/cta/partners.jpg",
    author: "Unsplash",
    sourceUrl: "https://unsplash.com/photos/I49bIyEHaIs",
  },
  news: {
    src: "/images/cta/news.jpg",
    author: "Unsplash",
    sourceUrl: "https://unsplash.com/photos/_TPjI57-uMk",
  },
  contact: {
    src: "/images/home/hero-2.jpg",
    author: "wirestock",
    sourceUrl: `${MAGNIFIC}local-market-scene-with-happy-traders_16538591.htm`,
  },
}

/** The band's photo on the page of `key` (the home page's on any other). */
export function ctaPhotoFor(key: RouteKey | undefined): CtaPhoto {
  return key && key in CTA_PHOTOS ? CTA_PHOTOS[key as keyof typeof CTA_PHOTOS] : CTA_PHOTOS.home
}
