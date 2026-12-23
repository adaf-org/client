/**
 * In-article navigation: the id each "## heading" gets, and the list of
 * headings a table of contents needs. Both use the same function, so a
 * contents link always lands on its heading.
 */

/** "Dix-sept ans de croissance" → "dix-sept-ans-de-croissance". Accents dropped, never empty. */
export function headingId(text: string): string {
  const id = text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[²³]/g, (digit) => (digit === "²" ? "2" : "3"))
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
  return id || "section"
}

export interface Heading {
  id: string
  text: string
}

/** The second-level headings of a Markdown text, in order (code blocks skipped). */
export function markdownHeadings(markdown: string | null | undefined): Heading[] {
  if (!markdown) return []
  const headings: Heading[] = []
  let inCode = false
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) inCode = !inCode
    if (inCode) continue
    const match = /^##\s+(.+?)\s*#*\s*$/.exec(line)
    if (match) {
      const text = match[1].replace(/[*_`]/g, "").trim()
      headings.push({ id: headingId(text), text })
    }
  }
  return headings
}
