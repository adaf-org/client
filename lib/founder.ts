import type { Locale } from "@/lib/i18n"
import type { ImageAsset } from "@/types"

/**
 * ADAF's founder, shown on the About page: photo, short biography and quote,
 * nothing else (ADAF's choice). The quote lives in dictionaries/<locale>.json
 * (about.founder_quote).
 *
 * Photo and biography are awaited from ADAF: while a value is null the page
 * keeps its place with a neutral placeholder. To publish, set the Cloudinary
 * photo and the biography (3 to 4 lines) in each language.
 */
export const FOUNDER: {
  name: string
  initials: string
  photo: ImageAsset | null
  bio: Record<Locale, string | null>
} = {
  name: "Dr K. Fokam",
  initials: "KF",
  photo: null,
  bio: { fr: null, en: null },
}
