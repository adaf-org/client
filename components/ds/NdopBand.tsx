import { cn } from "@/lib/utils"

const TONES = {
  indigo: "var(--indigo)",
  white: "#ffffff",
  heart: "var(--heart)",
} as const

interface NdopBandProps {
  /** Pattern colour; the band itself is transparent. */
  tone?: keyof typeof TONES
  className?: string
}

/**
 * A thin repeating band of lozenges, after the patterns of Ndop cloth from
 * Cameroon's West Region. ADAF's signature element: use it sparingly, as a
 * divider between major parts of a page. Decorative, hidden from assistive
 * technology, a few hundred bytes of inline SVG.
 */
export function NdopBand({ tone = "indigo", className }: Readonly<NdopBandProps>) {
  const id = `ndop-${tone}`
  const color = TONES[tone]

  return (
    <svg aria-hidden="true" focusable="false" className={cn("block h-4 w-full", className)}>
      <defs>
        <pattern id={id} width="32" height="16" patternUnits="userSpaceOnUse">
          <path d="M8 1.5 14.5 8 8 14.5 1.5 8Z" fill={color} />
          <path d="M24 4.5 27.5 8 24 11.5 20.5 8Z" fill="none" stroke={color} strokeWidth="1.5" />
          <path d="M16 0v4M16 12v4" stroke={color} strokeWidth="1.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
