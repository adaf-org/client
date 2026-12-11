import Link from "next/link"
import { NdopBand } from "@/components/ds/NdopBand"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"

interface MagazineFeatureProps {
  locale: Locale
  labels: Dictionary["news"]
}

const MAGAZINE_TITLE = "Le Défi du Pauvre"

/**
 * ADAF's magazine. The cover is typographic until ADAF sends real covers and
 * back issues (PDF), which will then be listed here; the two sheets behind it
 * stand for those back issues.
 */
export function MagazineFeature({ locale, labels }: Readonly<MagazineFeatureProps>) {
  return (
    <div className="grid items-center gap-14 md:grid-cols-12 md:gap-16">
      <div
        aria-hidden="true"
        className="relative mr-4 w-full max-w-[17rem] sm:mx-auto sm:max-w-sm md:col-span-5 md:mr-0 md:max-w-none"
      >
        <div className="absolute inset-0 translate-x-4 translate-y-3 rotate-[4deg] rounded-sm bg-brand-deep" />
        <div className="absolute inset-0 translate-x-2 translate-y-1.5 rotate-[2deg] rounded-sm bg-heart" />
        <div className="surface-dark relative flex aspect-[3/4] flex-col rounded-sm bg-brand text-brand-200 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.6)]">
          <NdopBand tone="white" className="mt-6 opacity-70" />
          <div className="flex flex-1 flex-col p-6 sm:p-8 md:p-10">
            <p className="text-5xl leading-[0.9] font-bold tracking-[-0.03em] text-white sm:text-6xl md:text-7xl">
              {MAGAZINE_TITLE}
            </p>
            <p className="mt-5 text-lg">{labels.magazine_label}</p>
            <p className="mt-auto max-w-[16rem] border-t border-brand-200/40 pt-4 text-base leading-snug">
              {typeset(labels.magazine_topics)}
            </p>
          </div>
        </div>
      </div>

      <div className="md:col-span-7">
        <h2 id="magazine-title" className="text-4xl leading-tight tracking-[-0.01em] md:text-5xl">
          <cite>{MAGAZINE_TITLE}</cite>
        </h2>
        <p className="mt-6 max-w-xl text-lg md:text-xl md:leading-relaxed">{typeset(labels.magazine_body)}</p>
        <p className="mt-4 max-w-xl text-muted-ink">{typeset(labels.magazine_issues)}</p>
        <Button asChild size="lg" variant="outline" className="mt-8">
          <Link href={href(locale, "contact")}>{labels.magazine_contact}</Link>
        </Button>
      </div>
    </div>
  )
}
