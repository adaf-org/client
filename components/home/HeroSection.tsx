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

export function HeroSection({ hero, motto }: Readonly<HeroSectionProps>) {
  return (
    <section id={HOME_PAGE_IDS.HERO} aria-labelledby="hero-title" className="bg-white">
      <Container className="grid items-center gap-10 py-12 md:grid-cols-12 md:gap-12 md:py-20">
        <div className="md:col-span-7">
          <h1 id="hero-title" className="text-4xl leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
            {typeset(hero.title)}
          </h1>
          {hero.description && <p className="mt-6 max-w-[38rem] text-lg text-muted-ink md:text-xl">{typeset(hero.description)}</p>}

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {hero.primary_button && (
              <Button asChild size="lg">
                <LocalizedLink href={resolveHref(hero.primary_button.href, `#${HOME_PAGE_IDS.FOCUS_AREA}`)}>
                  {hero.primary_button.label}
                </LocalizedLink>
              </Button>
            )}
            {hero.secondary_button && (
              <Button asChild size="lg" variant="outline">
                <LocalizedLink href={resolveHref(hero.secondary_button.href, ROUTES_PAGES.PARTNERS)}>
                  {hero.secondary_button.label}
                </LocalizedLink>
              </Button>
            )}
          </div>

          <p className="mt-10 flex items-center gap-3 text-lg text-heart-ink">
            <Heart className="size-6 shrink-0 text-heart" />
            <em>{motto}</em>
          </p>
        </div>

        {hero.image?.url && (
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg md:col-span-5">
            <Image
              src={hero.image.url}
              alt={hero.image.alt ?? ""}
              fill
              priority
              sizes="(min-width: 1200px) 470px, (min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </Container>
      <NdopBand tone="heart" />
    </section>
  )
}
