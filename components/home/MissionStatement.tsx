import { Container } from "@/components/ds/Container"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import { ROUTES_PAGES } from "@/lib/contants"
import { MISSION } from "@/lib/home-content"
import type { Locale } from "@/lib/i18n"
import { typeset } from "@/lib/typography"

interface MissionStatementProps {
  locale: Locale
  title: string
  linkLabel: string
}

/** ADAF in one sentence, set large: the first thing read after the hero. */
export function MissionStatement({ locale, title, linkLabel }: Readonly<MissionStatementProps>) {
  return (
    <section aria-labelledby="mission-title" className="bg-white pt-16 md:pt-24">
      <Container>
        <h2 id="mission-title" className="sr-only">
          {title}
        </h2>
        <p className="max-w-[52rem] text-2xl leading-snug tracking-[-0.01em] text-ink md:text-[2.5rem] md:leading-[1.2]">
          {typeset(MISSION[locale])}
        </p>
        <p className="mt-8">
          <LocalizedLink
            href={ROUTES_PAGES.ABOUT}
            className="text-lg font-semibold text-indigo-700 underline underline-offset-4 hover:text-heart-ink"
          >
            {linkLabel}
          </LocalizedLink>
        </p>
      </Container>
    </section>
  )
}
