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
    src: "/images/home/hero-3.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}countryside-people-pushing-wheelbarrow_11290705.htm`,
  },
  projects: {
    src: "/images/cta/projects.jpg",
    author: "Unsplash",
    sourceUrl: "https://unsplash.com/photos/DTUFoTIhzgU",
  },
  partners: {
    src: "/images/home/field-microfinance.jpg",
    author: "Magnific",
    sourceUrl: `${MAGNIFIC}medium-shot-women-market_11241140.htm`,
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
