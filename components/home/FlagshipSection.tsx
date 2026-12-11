import Image from "next/image"
import { Button } from "@/components/ui/button"
import { CountUp } from "@/components/ds/CountUp"
import { Container } from "@/components/ds/Container"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import { PARTNERS_PAGE_IDS, ROUTES_PAGES } from "@/lib/contants"
import { FLAGSHIP, figureSuffix } from "@/lib/home-content"
import type { Locale } from "@/lib/i18n"
import { typeset } from "@/lib/typography"

interface FlagshipSectionProps {
  locale: Locale
  image: string | null
  linkLabel: string
}

/** ADAF's flagship programme, the MUFFA women's microbanks, with its figures (deck, slide 16). */
export function FlagshipSection({ locale, image, linkLabel }: Readonly<FlagshipSectionProps>) {
  return (
    <section id="muffa" aria-labelledby="muffa-title" className="bg-indigo py-16 text-indigo-200 md:py-24">
      <Container className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-7">
          <h2 id="muffa-title" className="text-3xl text-white md:text-4xl">
            {typeset(FLAGSHIP.title[locale])}
          </h2>
          <p className="mt-5 max-w-[38rem] text-lg">{typeset(FLAGSHIP.text[locale])}</p>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/20 pt-8">
            {FLAGSHIP.figures.map((figure) => (
              <div key={figure.label.en} className="flex flex-col">
                <dt className="order-2 mt-2 text-base">{figure.label[locale]}</dt>
                <dd className="order-1 text-3xl leading-none font-bold tracking-[-0.02em] text-white md:text-4xl">
                  <CountUp value={figure.value} locale={locale} decimals={figure.decimals} suffix={figureSuffix(figure, locale)} />
                </dd>
              </div>
            ))}
          </dl>

          <Button asChild size="lg" variant="outline" className="mt-10 border-white text-white hover:bg-white hover:text-indigo">
            <LocalizedLink href={`${ROUTES_PAGES.PARTNERS}#${PARTNERS_PAGE_IDS.PRODUCT}`}>{linkLabel}</LocalizedLink>
          </Button>
        </div>

        {image && (
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-lg md:col-span-5 md:max-w-none">
            <Image src={image} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
        )}
      </Container>
    </section>
  )
}
