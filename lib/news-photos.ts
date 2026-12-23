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

type ArticlePhoto = {
  src: string
  alt: Record<Locale, string>
  /** Focus of the crop in the wide hero, when the subject is off centre. */
  position?: string
  /**
   * Name of the CMS image this photo leads instead of: a page scanned from
   * Le Défi du Pauvre, too small and grainy for the hero. The scan stays in
   * the article, as a captioned figure after the first paragraph.
   */
  replaces?: string
  sourceUrl: string
}

/**
 * Photo of an article, by slug (same licence and record as above): for an
 * article with no photo in the CMS, or with only a magazine scan (replaces).
 * Any other CMS photo wins: once ADAF adds a real one, this goes.
 */
const ARTICLE_PHOTOS: Record<string, ArticlePhoto> = {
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
  "tournee-amc2-2017": {
    src: "/images/news/tournee-amc2.jpg",
    alt: { fr: "Une séance de travail autour d'une table", en: "A working session around a table" },
    position: "center 40%",
    replaces: "2017_atelier_nkongsamba",
    sourceUrl: "https://unsplash.com/photos/Y4uoL2SIGUQ",
  },
  "mc2-loum-siege-2017": {
    src: "/images/news/mc2-loum.jpg",
    alt: { fr: "Des notables en tenue traditionnelle, lors d'une cérémonie", en: "Notables in traditional dress at a ceremony" },
    position: "center 25%",
    replaces: "2017_mc2_loum",
    sourceUrl: "https://unsplash.com/photos/lNrp5eNli1M",
  },
  "mc2-bahouan-dix-ans": {
    src: "/images/news/mc2-bahouan.jpg",
    alt: { fr: "Un agriculteur au chapeau de paille dans son champ", en: "A farmer in a straw hat in his field" },
    position: "center 25%",
    replaces: "2015_mc2_bahouan",
    sourceUrl: "https://unsplash.com/photos/2iN4NvSgVNg",
  },
  "modele-mc2-guinee-2015": {
    src: "/images/news/guinee-muffa.jpg",
    alt: { fr: "Des femmes et des jeunes filles réunies, souriantes", en: "Women and girls gathered, smiling" },
    position: "center 35%",
    replaces: "2015_guinee",
    sourceUrl: "https://unsplash.com/photos/0cgpyigyIkM",
  },
  "cgf-portefeuille-muffa-2015": {
    src: "/images/news/cgf-muffa.jpg",
    alt: { fr: "Trois femmes discutent autour d'un café", en: "Three women talking over coffee" },
    position: "center 30%",
    replaces: "2015_cgf_muffa",
    sourceUrl: "https://unsplash.com/photos/GLLeZ59t3bA",
  },
  "quatre-mc2-ouvertes-2015": {
    src: "/images/news/quatre-mc2.jpg",
    alt: { fr: "Un agriculteur appuyé sur sa canne au bord d'un champ de maïs", en: "A farmer leaning on his stick beside a maize field" },
    position: "center 40%",
    replaces: "2015_mc2_bangoua",
    sourceUrl: "https://unsplash.com/photos/zwzYV17kSyw",
  },
  "esesame-libreville-2018": {
    src: "/images/news/esesame.jpg",
    alt: { fr: "Des mains saisissent des données sur un ordinateur portable", en: "Hands entering data on a laptop" },
    replaces: "2018_esesame",
    sourceUrl: "https://unsplash.com/photos/BAXnmmNE5IE",
  },
  "formation-agents-session-2018": {
    src: "/images/news/formation-agents-2018.jpg",
    alt: { fr: "Trois hommes en séance de travail autour d'ordinateurs", en: "Three men in a working session around laptops" },
    position: "center 35%",
    replaces: "2018_formation_agents",
    sourceUrl: "https://unsplash.com/photos/dfmsZyFVi_I",
  },
  "mc2-kekem-siege-2018": {
    src: "/images/news/mc2-kekem.jpg",
    alt: { fr: "Un homme attentif parmi l'assistance d'une réunion", en: "An attentive man in the audience of a meeting" },
    position: "center 35%",
    replaces: "2018_mc2_kekem",
    sourceUrl: "https://unsplash.com/photos/V9ObgFXqkrU",
  },
  "mc2-nkolmetet-ouverture-2018": {
    src: "/images/news/mc2-nkolmetet.jpg",
    alt: { fr: "Une foule rassemblée pour un événement au village", en: "A crowd gathered for an event in a village" },
    position: "center 65%",
    replaces: "2018_mc2_nkolmetet",
    sourceUrl: "https://unsplash.com/photos/iOS-rtpsQk4",
  },
  "mc2-edea-ouverture-2018": {
    src: "/images/news/mc2-edea.jpg",
    alt: { fr: "Des motos chargées de plantain sur un pont", en: "Motorbikes loaded with plantains on a bridge" },
    position: "center 68%",
    replaces: "2018_mc2_edea",
    sourceUrl: "https://unsplash.com/photos/Vovewf5-mvc",
  },
}

type Asset = { url: string; alt: string | null }

/** The scan as a markdown figure after the first paragraph; its alt text is the caption. */
function withScan(content: string, scan: Asset): string {
  const caption = (scan.alt ?? "").replace(/["\[\]]/g, "")
  const figure = `![${caption}](${scan.url} "${caption}")`
  const end = content.indexOf("\n\n")
  return end === -1 ? `${content}\n\n${figure}` : `${content.slice(0, end)}\n\n${figure}${content.slice(end)}`
}

/** The post with its photo from this list, when the CMS has none or only a magazine scan. */
export function withArticlePhoto<T extends { slug: string; post_image?: Asset | null; post_content: string }>(post: T, locale: Locale): T {
  const photo = ARTICLE_PHOTOS[post.slug]
  const cms = post.post_image?.url ? post.post_image : null
  if (!photo || (cms && !(photo.replaces && cms.url.includes(photo.replaces)))) return post
  return {
    ...post,
    post_image: { url: photo.src, alt: photo.alt[locale] },
    post_content: cms ? withScan(post.post_content, cms) : post.post_content,
  }
}

/** Crop focus of an article's photo, when it is the one from this list and needs one. */
export function articlePhotoPosition(slug: string, url?: string | null): string | undefined {
  const photo = ARTICLE_PHOTOS[slug]
  return photo && url === photo.src ? photo.position : undefined
}
