const NBSP = "\u00a0" // no-break space
const NNBSP = "\u202f" // narrow no-break space

/**
 * Typographic spacing for CMS text, so French text never breaks in the
 * wrong place:
 * - thousands groups stay together: "148 176" → "148 176" (narrow nbsp)
 * - no line break before ; ! ? (narrow nbsp) or : (nbsp), French style
 * - « guillemets » keep their inner spaces
 * English text has no space before punctuation, so it is left unchanged.
 */
export function typeset(text: string | null | undefined): string {
  if (!text) return ""
  return text
    .replace(/(\d) (?=\d{3}\b)/g, `$1${NNBSP}`)
    .replace(/ ([;!?])/g, `${NNBSP}$1`)
    .replace(/ :/g, `${NBSP}:`)
    .replace(/« /g, `«${NBSP}`)
    .replace(/ »/g, `${NBSP}»`)
}
