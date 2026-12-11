import Image from "next/image"
import { Container } from "@/components/ds/Container"
import { HOME_PAGE_IDS } from "@/lib/contants"
import { FIELDS, type HomeImageSlot } from "@/lib/home-content"
import type { Locale } from "@/lib/i18n"
import { typeset } from "@/lib/typography"

interface FieldsOfActionProps {
  locale: Locale
  title: string
  intro: string
  images: Partial<Record<HomeImageSlot, string | null>>
}

/**
 * ADAF's five fields of action (deck, slides 9–10). The introduction stays in
 * view on wide screens while the fields scroll past it. The fields are not a
 * sequence, so they carry no numbers.
 */
export function FieldsOfAction({ locale, title, intro, images }: Readonly<FieldsOfActionProps>) {
  return (
    <section id={HOME_PAGE_IDS.FOCUS_AREA} aria-labelledby="fields-title" className="scroll-mt-20 bg-mist py-16 md:py-24">
      <Container className="grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <h2 id="fields-title" className="text-3xl md:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg text-muted-ink">{typeset(intro)}</p>
          </div>
        </div>

        <ul className="divide-y divide-line md:col-span-8">
          {FIELDS.map((field) => {
            const image = images[field.image]
            return (
              <li key={field.id} id={`field-${field.id}`} className="grid gap-5 py-8 first:pt-0 last:pb-0 sm:grid-cols-5 sm:gap-8">
                {image && (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-line sm:col-span-2">
                    <Image src={image} alt="" fill sizes="(min-width: 768px) 25vw, (min-width: 640px) 40vw, 100vw" className="object-cover" />
                  </div>
                )}
                <div className={image ? "sm:col-span-3" : "sm:col-span-5"}>
                  <h3 className="text-2xl">{field.title[locale]}</h3>
                  <p className="mt-3 text-lg">{typeset(field.text[locale])}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
