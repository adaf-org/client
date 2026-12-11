import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Container } from "./Container"

const TONES = {
  /** Transparent: the paper texture behind the page shows through. */
  white: "",
  mist: "bg-mist",
  brand: "surface-dark bg-brand text-brand-200 [&_h2]:text-white [&_h3]:text-white",
} as const

interface SectionProps {
  /** Anchor id (e.g. for in-page links). */
  id?: string
  title?: ReactNode
  /** Short introduction under the title. */
  intro?: ReactNode
  /** Visually hide the title (still announced by screen readers). */
  hideTitle?: boolean
  /** Element placed at the right of the title on wide screens (e.g. a "see all" link). */
  aside?: ReactNode
  tone?: keyof typeof TONES
  className?: string
  children: ReactNode
}

/** A page section: background tone, vertical rhythm and an optional h2 + intro. */
export function Section({
  id,
  title,
  intro,
  hideTitle,
  aside,
  tone = "white",
  className,
  children,
}: Readonly<SectionProps>) {
  const titleId = id ? `${id}-title` : undefined

  return (
    <section
      id={id}
      aria-labelledby={title ? titleId : undefined}
      className={cn(TONES[tone], "py-16 md:py-24", className)}
    >
      <Container>
        {title && (
          <div
            className={cn(
              "mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between",
              hideTitle && "sr-only",
            )}
          >
            <div className="max-w-2xl">
              <h2 id={titleId} className="text-3xl md:text-4xl">
                {title}
              </h2>
              {intro && <p className="mt-4 text-lg">{intro}</p>}
            </div>
            {aside && <div className="shrink-0">{aside}</div>}
          </div>
        )}
        {children}
      </Container>
    </section>
  )
}
