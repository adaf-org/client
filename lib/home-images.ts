import "server-only"
import { existsSync } from "node:fs"
import path from "node:path"
import type { HomeImageSlot } from "@/lib/home-content"

/**
 * Home page photos. Drop a file named after its slot in public/images/home/
 * (e.g. field-agriculture.jpg, resized to ≤ 1600 px wide) and it replaces the
 * stand-in at the next build. Until then a CMS photo stands in, or nothing.
 */

const DIR = path.join(process.cwd(), "public", "images", "home")
const EXTENSIONS = [".jpg", ".jpeg", ".webp", ".png"]
const CMS = "https://res.cloudinary.com/daw6bzj8m/image/upload/"

const STAND_INS: Partial<Record<HomeImageSlot, string>> = {
  "mosaic-1": `${CMS}v1756306281/post_image_8_6e1e3ffdce.jpg`,
  "mosaic-2": `${CMS}v1756307385/post_image_12_ab98ba2f07.jpg`,
  "field-microfinance": `${CMS}v1756290515/post_image_19_abc8f1add3.jpg`,
  "field-agriculture": `${CMS}v1756306281/post_image_8_6e1e3ffdce.jpg`,
  "field-education": `${CMS}v1756307385/post_image_12_ab98ba2f07.jpg`,
  "field-social": `${CMS}v1756285326/post_image_6_29cf0c220d.jpg`,
  "field-research": `${CMS}v1756306004/post_image_14_5d86e8749c.jpg`,
  "flagship-muffa": `${CMS}v1756290515/post_image_19_abc8f1add3.jpg`,
}

/**
 * Where each local photo comes from (Magnific or Unsplash stock). Not shown on the site,
 * by ADAF's choice: kept so every photo can be traced back to its licence.
 * Magnific's free licence asks for attribution; a Premium plan lifts that.
 * Update this list when a file in public/images/home/ changes.
 */
export interface ImageCredit {
  author: string
  sourceUrl: string
}

const MAGNIFIC = "https://www.magnific.com/free-photo/"

export const PHOTO_SOURCES: Partial<Record<HomeImageSlot, ImageCredit>> = {
  // ADAF's own photo, from its presentation (Aug. 2026), plates blurred; same file as contact/building.jpg.
  "hero-office": { author: "ADAF", sourceUrl: "Présentation ADAF 31 aout 2026 (ppt/media/image2.jpeg)" },
  "hero-1": { author: "Iwaria Inc. (Unsplash)", sourceUrl: "https://unsplash.com/photos/M7ALc3UuX_g" },
  "hero-2": { author: "Christina @ wocintechchat.com (Unsplash)", sourceUrl: "https://unsplash.com/photos/faEfWCdOKIg" },
  "hero-3": { author: "Ufoma Ojo (Unsplash)", sourceUrl: "https://unsplash.com/photos/MDcaad-_hv0" },
  "insight-1": { author: "Magnific", sourceUrl: `${MAGNIFIC}close-up-colleagues-discussing_15479695.htm` },
  "insight-2": {
    author: "ASphotofamily",
    sourceUrl: `${MAGNIFIC}young-african-dressmaker-woman-sews-clothes-sewing-machine-tailor-office-black-seamstress-women_26152741.htm`,
  },
  "insight-3": { author: "Magnific", sourceUrl: `${MAGNIFIC}medium-shot-students-with-notebook_13360567.htm` },
  "mosaic-1": { author: "Magnific", sourceUrl: `${MAGNIFIC}medium-shot-smiley-woman-market_11621480.htm` },
  "mosaic-2": { author: "Blessing Olarewaju (Unsplash)", sourceUrl: "https://unsplash.com/photos/_PZ6HHGyB_o" },
  "field-microfinance": { author: "Vitaly Gariev (Unsplash)", sourceUrl: "https://unsplash.com/photos/HDp1gq6FsRI" },
  "field-agriculture": { author: "Desmond Charles Mushi (Unsplash)", sourceUrl: "https://unsplash.com/photos/PM_gR1RAm9c" },
  "field-education": { author: "Magnific", sourceUrl: `${MAGNIFIC}medium-shot-people-measuring-wood_13658943.htm` },
  "field-social": { author: "Nem Malosi (Unsplash)", sourceUrl: "https://unsplash.com/photos/eeENbZucSK0" },
  "field-research": {
    author: "pressfoto",
    sourceUrl: `${MAGNIFIC}side-view-businesswoman-showing-analytical-charts-her-male-coworker_5839622.htm`,
  },
  "flagship-muffa": { author: "Christina @ wocintechchat.com (Unsplash)", sourceUrl: "https://unsplash.com/photos/4PU-OC8sW98" },
}

function localFile(slot: HomeImageSlot): string | null {
  for (const extension of EXTENSIONS) {
    if (existsSync(path.join(DIR, slot + extension))) return `/images/home/${slot}${extension}`
  }
  return null
}

/** URL of the photo for a slot, or null. `fallback` (e.g. the CMS hero image) wins over the stand-in. */
export function homeImage(slot: HomeImageSlot, fallback?: string | null): string | null {
  return localFile(slot) || fallback || STAND_INS[slot] || null
}
