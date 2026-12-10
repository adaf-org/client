import Image from "next/image"
import Link from "next/link"
import type { ImageAsset } from "@/types"

interface ArticleCardProps {
  href: string
  title: string
  summary?: string | null
  image?: ImageAsset | null
  /** Topic or category, shown above the title. */
  topic?: string | null
  /** Already formatted date, plus its machine-readable value. */
  date?: { label: string; iso: string } | null
  headingLevel?: "h2" | "h3"
}

/**
 * A news item in a list. The title is the link (one link per card for
 * screen readers); the whole card stays clickable through the link's
 * pseudo-element.
 */
export function ArticleCard({ href, title, summary, image, topic, date, headingLevel = "h2" }: Readonly<ArticleCardProps>) {
  const Heading = headingLevel

  return (
    <article className="group relative flex flex-col">
      <div className="relative mb-5 aspect-[3/2] overflow-hidden rounded-md bg-mist">
        {image?.url && (
          <Image src={image.url} alt="" fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
        )}
      </div>
      {(topic || date) && (
        <p className="mb-2 flex flex-wrap gap-x-3 text-sm text-muted-ink">
          {topic && <span className="font-semibold text-heart-ink">{topic}</span>}
          {date && <time dateTime={date.iso}>{date.label}</time>}
        </p>
      )}
      <Heading className="text-xl">
        <Link
          href={href}
          className="text-ink no-underline after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4"
        >
          {title}
        </Link>
      </Heading>
      {summary && <p className="mt-3 line-clamp-3 text-muted-ink">{summary}</p>}
    </article>
  )
}
