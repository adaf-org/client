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
    fr: "Une femme lit le journal en buvant son café",
    en: "A woman reading the newspaper over a cup of coffee",
  },
  position: "center 5%",
  author: "Unsplash",
  sourceUrl: "https://unsplash.com/photos/4q1gW_VEfgA",
}

/**
 * Photo of an article that has none in the CMS, by slug (same licence and
 * record as above). The CMS photo always wins: once ADAF adds one, this goes.
 */
const ARTICLE_PHOTOS: Record<string, { src: string; alt: Record<Locale, string>; position?: string; sourceUrl: string }> = {
  "nyong-et-soo-mc2-agropole-2017": {
    src: "/images/news/nyong-et-soo-agropole.jpg",
    alt: { fr: "Un champ de maïs en fleurs", en: "A maize field in tassel" },
    sourceUrl: "https://unsplash.com/photos/855EM9zaNjU",
  },
  "enquete-satisfaction-membres-2015": {
    src: "/images/news/enquete-satisfaction.jpg",
    alt: { fr: "Deux femmes en conversation sur un canapé", en: "Two women in conversation on a sofa" },
    position: "center 0%",
    sourceUrl: "https://unsplash.com/photos/rCyiK4_aaWw",
  },
}

/** The post with its stand-in photo when the CMS has none. */
export function withArticlePhoto<T extends { slug: string; post_image?: { url: string; alt: string | null } | null }>(
  post: T,
  locale: Locale,
): T {
  const photo = post.post_image?.url ? undefined : ARTICLE_PHOTOS[post.slug]
  return photo ? { ...post, post_image: { url: photo.src, alt: photo.alt[locale] } } : post
}

/** Crop focus of an article's photo, when it needs one. */
export function articlePhotoPosition(slug: string): string | undefined {
  return ARTICLE_PHOTOS[slug]?.position
}
