import Image from "next/image"
import { CountUp } from "@/components/ds/CountUp"
import { Section } from "@/components/ds/Section"
import { FIGURES_SOURCE, KEY_FIGURES, figureSuffix, type KeyFigure } from "@/lib/home-content"
import type { Locale } from "@/lib/i18n"
import { typeset } from "@/lib/typography"
import { cn } from "@/lib/utils"

interface FiguresMosaicProps {
  locale: Locale
  title: string
  /** Two photos framing the figures (left and right on wide screens). */
  photos: [string | null, string | null]
}

/** One colour per figure, in order: they read as a set, not as identical cards. */
const TILE_TONES = [
  "bg-brand text-brand-200 [&_.figure]:text-white",
  "bg-white ring-1 ring-inset ring-line text-muted-ink [&_.figure]:text-heart-ink",
  "bg-ink text-white [&_.figure]:text-white",
  "bg-mist text-muted-ink [&_.figure]:text-heart-ink",
]

function FigureTile({ figure, locale, tone }: Readonly<{ figure: KeyFigure; locale: Locale; tone: string }>) {
  return (
    <div className={cn("flex flex-col justify-between gap-6 rounded-lg p-5 md:p-7", tone)}>
      <dt className="order-2 text-sm leading-snug sm:text-base">{typeset(figure.label[locale])}</dt>
      <dd className="figure order-1 text-4xl leading-none font-bold tracking-[-0.03em] sm:text-5xl lg:text-6xl">
        <CountUp
          value={figure.value}
          locale={locale}
          decimals={figure.decimals}
          suffix={figureSuffix(figure, locale)}
          plain={figure.isYear}
          still={figure.isYear}
        />
      </dd>
    </div>
  )
}

function PhotoTile({ src, className }: Readonly<{ src: string | null; className?: string }>) {
  // Data saver: phones drop the photos; wider grids keep the tile's place.
  if (!src) return <div aria-hidden="true" className={cn("rounded-lg bg-mist saver:max-md:hidden", className)} />
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-mist saver:max-md:hidden", className)}>
      <Image src={src} alt="" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
    </div>
  )
}

/**
 * Key figures framed by two photos. On wide screens: photo | 2 × 2 figures |
 * photo; on phones a two-column checkerboard. Figures are a description list
 * (label + value) so screen readers pair them.
 */
export function FiguresMosaic({ locale, title, photos }: Readonly<FiguresMosaicProps>) {
  const [first, second, third, fourth] = KEY_FIGURES

  return (
    <Section id="figures" title={title}>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
        <PhotoTile src={photos[0]} className="aspect-square md:row-span-2 md:aspect-auto" />
        <dl className="contents">
          <FigureTile figure={first} locale={locale} tone={TILE_TONES[0]} />
          <FigureTile figure={second} locale={locale} tone={TILE_TONES[1]} />
        </dl>
        <PhotoTile src={photos[1]} className="aspect-square md:col-start-4 md:row-span-2 md:row-start-1 md:aspect-auto" />
        <dl className="contents">
          <FigureTile figure={third} locale={locale} tone={TILE_TONES[2]} />
          <FigureTile figure={fourth} locale={locale} tone={TILE_TONES[3]} />
        </dl>
      </div>
      <p className="mt-6 max-w-2xl text-sm text-muted-ink">{typeset(FIGURES_SOURCE[locale])}</p>
    </Section>
  )
}
