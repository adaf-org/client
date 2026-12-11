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

export const CTA_PHOTOS: Record<RouteKey, CtaPhoto> = {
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
    src: "/images/home/insight-1.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}countryside-people-out-field-together_11290707.htm`,
  },
  contact: {
    src: "/images/home/hero-2.jpg",
    author: "wirestock",
    sourceUrl: `${MAGNIFIC}local-market-scene-with-happy-traders_16538591.htm`,
  },
}
