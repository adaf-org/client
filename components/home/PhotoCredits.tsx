import { Container } from "@/components/ds/Container"
import type { ImageCredit } from "@/lib/home-images"

interface PhotoCreditsProps {
  /** "Photos :" */
  label: string
  /** "sur Magnific" */
  source: string
  credits: ImageCredit[]
}

/** Attribution required by the free photo licence (see lib/home-images.ts). */
export function PhotoCredits({ label, source, credits }: Readonly<PhotoCreditsProps>) {
  if (!credits.length) return null

  return (
    <Container className="py-6">
      <p className="text-sm text-muted-ink">
        {label}{" "}
        {credits.map((credit, index) => (
          <span key={credit.author}>
            {index > 0 && ", "}
            <a href={credit.sourceUrl} className="underline hover:text-heart-ink" target="_blank" rel="noopener noreferrer">
              {credit.author}
            </a>
          </span>
        ))}{" "}
        {source}
      </p>
    </Container>
  )
}
