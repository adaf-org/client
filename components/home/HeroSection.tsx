import { Button } from "@/components/ui/button"
import { Container } from "@/components/ds/Container"
import { NdopBand } from "@/components/ds/NdopBand"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import type { Hero } from "@/types"
import { HOME_PAGE_IDS, ROUTES_PAGES } from "@/lib/contants"
import { resolveHref } from "@/lib/utils"
import { typeset } from "@/lib/typography"
import { HeroSlideshow } from "./HeroSlideshow"

interface HeroSectionProps {
  hero: Hero
  motto: string
  /** Slideshow photos (local files, CMS image or stand-in). */
  images: string[]
  /** object-position by photo URL, for photos that should not be centred. */
  focus?: Record<string, string>
  slideshowLabels: { region: string; pause: string; play: string; goTo: string }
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
 * Full-bleed slideshow, photos shown as they are (no veil). The title sits on
 * a frosted red panel (80 % red + blur, the photo shows through) on wide
 * screens, and on solid red under the photos on phones.
 * The hero fills the screen below the sticky header, so nothing hides under it.
 * The CMS description is not shown here (ADAF's choice): title, actions, motto.
 * The card keeps the size it had with the description (min height, larger title).
 */
export function HeroSection({ hero, motto, images, focus, slideshowLabels }: Readonly<HeroSectionProps>) {
  return (
    <section id={HOME_PAGE_IDS.HERO} aria-labelledby="hero-title" className="surface-dark relative isolate bg-brand">
      <HeroSlideshow
        images={images}
        focus={focus}
        labels={slideshowLabels}
        className="aspect-[4/3] w-full sm:aspect-[16/9] md:absolute md:inset-0 md:-z-10 md:aspect-auto"
      />

      <Container className="md:pointer-events-none md:flex md:min-h-[min(calc(100svh-var(--navbar-height)-1rem),48rem)] md:items-end md:py-10">
        <div className="py-10 text-white md:pointer-events-auto md:flex md:min-h-[33rem] md:w-full md:max-w-[36rem] md:flex-col md:rounded-lg md:bg-brand/80 md:p-9 md:shadow-xl md:shadow-ink/20 md:backdrop-blur-xl md:backdrop-saturate-150 lg:min-h-[30.25rem] lg:max-w-[46rem] lg:p-11">
          <h1 id="hero-title" className="text-4xl leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl md:text-[3.25rem] lg:text-[3.75rem]">
            {typeset(hero.title)}
          </h1>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-auto md:pt-8">
            {hero.primary_button && (
              <Button asChild size="lg" className="bg-white text-heart-ink hover:bg-brand-200">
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
                className="border-white text-white hover:bg-white hover:text-brand"
              >
                <LocalizedLink href={resolveHref(hero.secondary_button.href, ROUTES_PAGES.PARTNERS)}>
                  {hero.secondary_button.label}
                </LocalizedLink>
              </Button>
            )}
          </div>

          <p className="mt-8 flex items-center gap-3 text-lg text-white">
            <Heart className="size-6 shrink-0 text-white" />
            <em>{motto}</em>
          </p>
        </div>
      </Container>
      <NdopBand tone="heart" />
    </section>
  )
}
