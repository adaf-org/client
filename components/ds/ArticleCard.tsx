import Image from "next/image"
import Link from "next/link"
import type { ImageAsset } from "@/types"
import { cn } from "@/lib/utils"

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
  /** The lead article: picture beside the text on wide screens, larger title. */
  featured?: boolean
}

/**
 * A news item in a list. The title is the link (one link per card for
 * screen readers); the whole card stays clickable through the link's
 * pseudo-element.
 */
export function ArticleCard({
  href,
  title,
  summary,
  image,
  topic,
  date,
  headingLevel = "h2",
  featured = false,
}: Readonly<ArticleCardProps>) {
  const Heading = headingLevel

  return (
    <article
      className={cn("group relative flex flex-col", featured && "md:grid md:grid-cols-12 md:items-center md:gap-12")}
    >
      <div
        className={cn(
          "relative mb-5 aspect-[3/2] overflow-hidden rounded-md bg-mist saver:hidden",
          featured && "md:col-span-7 md:mb-0",
        )}
      >
        {image?.url && (
          <Image
            src={image.url}
            alt=""
            fill
            priority={featured}
            sizes={
              featured ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"
            }
            className="object-cover"
          />
        )}
      </div>
      <div className={cn(featured && "md:col-span-5")}>
        {(topic || date) && (
          <p className="mb-2 flex flex-wrap gap-x-3 text-sm text-muted-ink">
            {topic && <span className="font-semibold text-heart-ink">{topic}</span>}
            {date && <time dateTime={date.iso}>{date.label}</time>}
          </p>
        )}
        <Heading className={featured ? "text-3xl leading-tight md:text-4xl" : "text-xl"}>
          <Link
            href={href}
            className="text-ink no-underline after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4"
          >
            {title}
          </Link>
        </Heading>
        {summary && (
          <p className={cn("mt-3 text-muted-ink", featured ? "line-clamp-4 text-lg" : "line-clamp-3")}>{summary}</p>
        )}
      </div>
    </article>
  )
}
