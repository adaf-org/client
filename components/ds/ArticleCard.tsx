import Image from "next/image"
import Link from "next/link"
import type { ImageAsset } from "@/types"
import { cn } from "@/lib/utils"

interface ArticleCardProps {
  href: string
  title: string
  summary?: string | null
  image?: ImageAsset | null
  /** Focus of the picture's crop (CSS object-position), when the subject is off centre. */
  imagePosition?: string
  /** Topic or category, shown above the title. */
  topic?: string | null
  /** Already formatted date, plus its machine-readable value. */
  date?: { label: string; iso: string } | null
  /** Who wrote it, shown in the byline. */
  author?: string | null
  /** "3 min de lecture". */
  readingTime?: string | null
  headingLevel?: "h2" | "h3"
  /** The lead story: picture beside the text on wide screens, larger title and summary. */
  featured?: boolean
  /** Small label above the lead story's topic, e.g. "À la une". */
  kicker?: string
}

/**
 * A news item in a list, laid out like a blog card: picture, topic, title,
 * summary, then a byline (author, date, reading time). The title is the only
 * link (one link per card for screen readers); the whole card stays
 * clickable through the link's pseudo-element.
 */
export function ArticleCard({
  href,
  title,
  summary,
  image,
  imagePosition,
  topic,
  date,
  author,
  readingTime,
  headingLevel = "h2",
  featured = false,
  kicker,
}: Readonly<ArticleCardProps>) {
  const Heading = headingLevel

  return (
    <article
      className={cn("group relative flex h-full flex-col", featured && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-12")}
    >
      <div
        className={cn(
          "relative mb-5 overflow-hidden bg-mist saver:hidden",
          featured ? "aspect-[16/10] lg:col-span-7 lg:mb-0" : "aspect-[3/2]",
        )}
      >
        {image?.url ? (
          <Image
            src={image.url}
            alt=""
            fill
            priority={featured}
            sizes={featured ? "(min-width: 1024px) 680px, 100vw" : "(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw"}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
          />
        ) : (
          <NoPicture topic={topic} />
        )}
      </div>

      <div className={cn("flex flex-1 flex-col", featured && "lg:col-span-5")}>
        {(kicker || topic) && (
          <p className="mb-2 flex flex-wrap items-baseline gap-3 font-news text-base font-bold [font-variant-caps:all-small-caps] tracking-[0.06em]">
            {kicker && <span className="bg-heart-ink px-2 text-white">{kicker}</span>}
            {topic && <span className="text-heart-ink">{topic}</span>}
          </p>
        )}
        <Heading
          className={cn(
            "font-news text-balance",
            featured ? "text-4xl leading-[1.06] md:text-[3.25rem]" : "text-2xl leading-snug",
          )}
        >
          <Link
            href={href}
            className="text-ink no-underline after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4"
          >
            {title}
          </Link>
        </Heading>
        {summary && (
          <p className={cn("mt-3 font-news text-muted-ink", featured ? "line-clamp-4 text-xl italic md:text-[1.375rem]" : "line-clamp-3 text-[1.0625rem]")}>
            {summary}
          </p>
        )}
        <Byline author={author} date={date} readingTime={readingTime} className={featured ? "mt-6" : "mt-auto pt-5"} />
      </div>
    </article>
  )
}

/** Author, date and reading time, separated by thin rules. */
export function Byline({
  author,
  date,
  readingTime,
  className,
}: Readonly<{ author?: string | null; date?: { label: string; iso: string } | null; readingTime?: string | null; className?: string }>) {
  const parts = [
    author ? <span key="author" className="font-semibold text-ink">{author}</span> : null,
    date ? <time key="date" dateTime={date.iso}>{date.label}</time> : null,
    readingTime ? <span key="time">{readingTime}</span> : null,
  ].filter(Boolean)
  if (parts.length === 0) return null

  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-ink", className)}>
      {parts.map((part, index) => (
        <span key={index} className="inline-flex items-center gap-3">
          {index > 0 && <span aria-hidden="true" className="h-3.5 w-px bg-line" />}
          {part}
        </span>
      ))}
    </p>
  )
}

/** An article without a picture: its topic on the brand tint, so the grid keeps its rhythm. */
function NoPicture({ topic }: Readonly<{ topic?: string | null }>) {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-end bg-brand p-5">
      <span className="text-2xl leading-tight font-bold text-white/90">{topic ?? "ADAF"}</span>
      <span className="absolute top-5 left-5 size-3 rotate-45 bg-heart" />
    </div>
  )
}
