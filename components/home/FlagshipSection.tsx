import Image from "next/image"
import { Button } from "@/components/ui/button"
import { CountUp } from "@/components/ds/CountUp"
import { Container } from "@/components/ds/Container"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import { PARTNERS_PAGE_IDS, ROUTES_PAGES } from "@/lib/contants"
import { FLAGSHIP, figureSuffix } from "@/lib/home-content"
import { MUFFA } from "@/lib/muffa"
import type { Locale } from "@/lib/i18n"
import { typeset } from "@/lib/typography"

interface FlagshipSectionProps {
  locale: Locale
  image: string | null
  linkLabel: string
  /** "MUFFA's motto" */
  mottoLabel: string
}

/** ADAF's flagship programme, the MUFFA women's microbanks, with its figures (deck, slide 16). */
export function FlagshipSection({ locale, image, linkLabel, mottoLabel }: Readonly<FlagshipSectionProps>) {
  return (
    <section id="muffa" aria-labelledby="muffa-title" className="surface-dark bg-brand py-16 text-brand-200 md:py-24">
      <Container className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-7">
          <h2 id="muffa-title" className="text-3xl text-white md:text-4xl">
            {typeset(FLAGSHIP.title[locale])}
          </h2>
          <p className="mt-5 max-w-[38rem] text-lg">{typeset(FLAGSHIP.text[locale])}</p>
          <p className="mt-4 max-w-[38rem] text-lg text-white">{typeset(FLAGSHIP.role[locale])}</p>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/20 pt-8">
            {FLAGSHIP.figures.map((figure) => (
              <div key={figure.label.en} className="flex flex-col">
                <dt className="order-2 mt-2 text-base">{figure.label[locale]}</dt>
                <dd className="order-1 text-3xl leading-none font-bold tracking-[-0.02em] text-white md:text-4xl">
                  <CountUp
                    value={figure.value}
                    locale={locale}
                    decimals={figure.decimals}
                    suffix={figureSuffix(figure, locale)}
                  />
                </dd>
              </div>
            ))}
          </dl>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="mt-10 border-white text-white hover:bg-white hover:text-brand"
          >
            <LocalizedLink href={`${ROUTES_PAGES.PARTNERS}#${PARTNERS_PAGE_IDS.PRODUCT}`}>{linkLabel}</LocalizedLink>
          </Button>
        </div>

        <figure className="mx-auto w-full max-w-md md:col-span-5 md:max-w-none">
          {image && (
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Image src={image} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            </div>
          )}
          {/* MUFFA's own motto (2025 calendar). */}
          <figcaption className="mt-6 border-l-4 border-white pl-5">
            <span className="block font-italic text-2xl leading-snug text-white">
              {locale === "fr" ? typeset(`« ${MUFFA.motto.fr} »`) : `“${MUFFA.motto.en}”`}
            </span>
            <span className="mt-2 block text-base">{mottoLabel}</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
