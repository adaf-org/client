import Link from "next/link"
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
 * Shown on the news page while it has no articles: presents ADAF's magazine.
 * The masthead panel is typographic until ADAF sends real covers and back
 * issues (PDF), which will then be listed here.
 */
export function MagazineFeature({ locale, labels }: Readonly<MagazineFeatureProps>) {
  return (
    <section aria-labelledby="magazine-title" className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
      <div
        aria-hidden="true"
        className="surface-dark flex aspect-[4/3] flex-col justify-between bg-brand p-8 text-brand-200 md:col-span-5 md:aspect-[4/5] md:p-10"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.2em]">ADAF · Magazine</p>
        <p className="text-5xl leading-[0.95] font-bold tracking-[-0.02em] text-white md:text-6xl">{MAGAZINE_TITLE}</p>
        <p className="border-t border-brand-200/40 pt-4 text-sm">{labels.magazine_topics}</p>
      </div>

      <div className="md:col-span-7">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-heart-ink">{labels.magazine_label}</p>
        <h2 id="magazine-title" className="mt-3 text-4xl leading-tight tracking-[-0.01em] md:text-5xl">
          <cite>{MAGAZINE_TITLE}</cite>
        </h2>
        <p className="mt-6 max-w-xl text-lg">{typeset(labels.magazine_body)}</p>
        <p className="mt-4 max-w-xl text-muted-ink">{typeset(labels.magazine_issues)}</p>
        <Button asChild size="lg" variant="outline" className="mt-8">
          <Link href={href(locale, "contact")}>{labels.magazine_contact}</Link>
        </Button>
        <p className="mt-12 max-w-xl border-t border-line pt-6 text-muted-ink">{typeset(labels.news_soon)}</p>
      </div>
    </section>
  )
}
