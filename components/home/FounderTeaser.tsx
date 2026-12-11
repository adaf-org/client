import Image from "next/image"
import { Container } from "@/components/ds/Container"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import { ROUTES_PAGES } from "@/lib/contants"
import { FOUNDER } from "@/lib/founder"
import { typeset } from "@/lib/typography"

interface FounderTeaserProps {
  title: string
  quote: string
  linkLabel: string
  photoAlt: string
}

/** The founder's words on development "with a human face", linking to his section on the About page. */
export function FounderTeaser({ title, quote, linkLabel, photoAlt }: Readonly<FounderTeaserProps>) {
  return (
    <section aria-labelledby="founder-teaser-title" className="bg-mist py-16 md:py-24">
      <Container className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
        {FOUNDER.photo && (
          <div className="relative mx-auto aspect-[4/5] w-48 overflow-hidden rounded-lg bg-white md:col-span-3 md:w-full">
            <Image src={FOUNDER.photo.url} alt={photoAlt} fill sizes="(min-width: 768px) 240px, 192px" className="object-cover" />
          </div>
        )}
        <figure className={FOUNDER.photo ? "md:col-span-9" : "md:col-span-12"}>
          <h2 id="founder-teaser-title" className="text-lg font-semibold text-heart-ink">
            {title}
          </h2>
          <blockquote className="mt-4 font-italic text-2xl leading-snug text-ink md:text-[2rem] md:leading-[1.3]">
            <p>“{typeset(quote)}”</p>
          </blockquote>
          <figcaption className="mt-6 flex flex-col items-start gap-3 text-lg">
            <span className="font-semibold text-ink">{FOUNDER.name}</span>
            <LocalizedLink
              href={`${ROUTES_PAGES.ABOUT}#founder`}
              className="font-semibold text-indigo-700 underline underline-offset-4 hover:text-heart-ink"
            >
              {linkLabel}
            </LocalizedLink>
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
