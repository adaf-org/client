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
    author: "Eye for Ebony (Unsplash)",
    sourceUrl: "https://unsplash.com/photos/aZzXKGcyWqk",
  },
  about: {
    src: "/images/cta/about.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}african-woman-teaching-children-class_13106491.htm`,
  },
  projects: {
    src: "/images/cta/projects.jpg",
    author: "Olawale Munna (Unsplash)",
    sourceUrl: "https://unsplash.com/photos/_ObjhzjnMmc",
  },
  impact: {
    src: "/images/home/insight-3.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}medium-shot-students-with-notebook_13360567.htm`,
  },
  partners: {
    src: "/images/cta/partners.jpg",
    author: "Unsplash",
    sourceUrl: "https://unsplash.com/photos/I49bIyEHaIs",
  },
  news: {
    src: "/images/cta/news.jpg",
    author: "Christina @ wocintechchat.com (Unsplash)",
    sourceUrl: "https://unsplash.com/photos/FqVyXS4T6PI",
  },
  contact: {
    src: "/images/home/hero-2.jpg",
    author: "Christina @ wocintechchat.com (Unsplash)",
    sourceUrl: "https://unsplash.com/photos/faEfWCdOKIg",
  },
}

/** The band's photo on the page of `key` (the home page's on any other). */
export function ctaPhotoFor(key: RouteKey | undefined): CtaPhoto {
  return key && key in CTA_PHOTOS ? CTA_PHOTOS[key as keyof typeof CTA_PHOTOS] : CTA_PHOTOS.home
}
