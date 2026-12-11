import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ds/Container"
import { NdopBand } from "@/components/ds/NdopBand"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import type { Hero } from "@/types"
import { HOME_PAGE_IDS, ROUTES_PAGES } from "@/lib/contants"
import { resolveHref } from "@/lib/utils"
import { typeset } from "@/lib/typography"

interface HeroSectionProps {
  hero: Hero
  motto: string
  /** Photo behind the title (local file, CMS image or stand-in). */
  image: string | null
}

/** The ADAF heart, after the logo. Decorative. */
function Heart({ className }: Readonly<{ className?: string }>) {
  return (
    <svg viewBox="0 0 24 22" aria-hidden="true" focusable="false" className={className}>
      <path
        d="M12 21.5 10.3 20C4.2 14.5.5 11.1.5 6.9.5 3.5 3.1 1 6.5 1c1.9 0 3.7.9 4.9 2.3h1.2C13.8 1.9 15.6 1 17.5 1c3.4 0 6 2.5 6 5.9 0 4.2-3.7 7.6-9.8 13.1Z"
        fill="currentColor"
      />
    </svg>
  )
}

/**
 * Full-bleed photo with the mission title over it. The indigo veil is strong
 * enough behind the text for white type to pass WCAG AA on any photo.
 */
export function HeroSection({ hero, motto, image }: Readonly<HeroSectionProps>) {
  return (
    <section id={HOME_PAGE_IDS.HERO} aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-indigo">
      {image && (
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[70%_center] md:object-center"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-indigo via-indigo/80 to-indigo/30 md:bg-gradient-to-r md:from-indigo/95 md:via-indigo/75 md:to-indigo/0"
      />

      <Container className="flex min-h-[min(86svh,46rem)] flex-col justify-end pt-40 pb-14 md:justify-center md:py-24">
        <div className="max-w-[40rem] text-white">
          <h1 id="hero-title" className="text-4xl leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            {typeset(hero.title)}
          </h1>
          {hero.description && <p className="mt-6 text-lg text-indigo-200 md:text-xl">{typeset(hero.description)}</p>}

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {hero.primary_button && (
              <Button asChild size="lg">
                <LocalizedLink href={resolveHref(hero.primary_button.href, `#${HOME_PAGE_IDS.FOCUS_AREA}`)}>
                  {hero.primary_button.label}
                </LocalizedLink>
              </Button>
            )}
            {hero.secondary_button && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-indigo"
              >
                <LocalizedLink href={resolveHref(hero.secondary_button.href, ROUTES_PAGES.PARTNERS)}>
                  {hero.secondary_button.label}
                </LocalizedLink>
              </Button>
            )}
          </div>

          <p className="mt-10 flex items-center gap-3 text-lg text-white">
            <Heart className="size-6 shrink-0 text-heart" />
            <em>{motto}</em>
          </p>
        </div>
      </Container>
      <NdopBand tone="heart" />
    </section>
  )
}
