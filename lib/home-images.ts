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
  "hero-1": { author: "Magnific", sourceUrl: `${MAGNIFIC}countryside-workers-together-field_11290768.htm` },
  "hero-2": { author: "wirestock", sourceUrl: `${MAGNIFIC}local-market-scene-with-happy-traders_16538591.htm` },
  "hero-3": { author: "Magnific", sourceUrl: `${MAGNIFIC}countryside-people-pushing-wheelbarrow_11290705.htm` },
  "hero-4": { author: "Magnific", sourceUrl: `${MAGNIFIC}happy-people-working-as-team_13658941.htm` },
  "insight-1": { author: "Magnific", sourceUrl: `${MAGNIFIC}countryside-people-out-field-together_11290707.htm` },
  "insight-2": {
    author: "ASphotofamily",
    sourceUrl: `${MAGNIFIC}young-african-dressmaker-woman-sews-clothes-sewing-machine-tailor-office-black-seamstress-women_26152741.htm`,
  },
  "insight-3": { author: "wirestock", sourceUrl: `${MAGNIFIC}african-farmer-taking-notes-farm_30222027.htm` },
  "mosaic-1": { author: "Magnific", sourceUrl: `${MAGNIFIC}countryside-woman-working-field_11290712.htm` },
  "mosaic-2": { author: "Magnific", sourceUrl: `${MAGNIFIC}close-up-smiley-woman-making-food_11241194.htm` },
  "field-microfinance": { author: "Magnific", sourceUrl: `${MAGNIFIC}medium-shot-women-market_11241140.htm` },
  "field-agriculture": { author: "Magnific", sourceUrl: `${MAGNIFIC}countryside-worker-holding-basket-with-peanuts_11290700.htm` },
  "field-education": { author: "Magnific", sourceUrl: `${MAGNIFIC}medium-shot-people-measuring-wood_13658943.htm` },
  "field-social": { author: "Magnific", sourceUrl: `${MAGNIFIC}group-african-kids-paying-attention-class_13106444.htm` },
  "field-research": {
    author: "pressfoto",
    sourceUrl: `${MAGNIFIC}side-view-businesswoman-showing-analytical-charts-her-male-coworker_5839622.htm`,
  },
  "flagship-muffa": { author: "wirestock", sourceUrl: `${MAGNIFIC}women-shopping-fruit-market_16538429.htm` },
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
