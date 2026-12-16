import Image from "next/image"
import { Section } from "@/components/ds/Section"
import { IDENTITY } from "@/lib/about-content"
import { BUILDING_PHOTO } from "@/lib/contact-content"
import type { Locale } from "@/lib/i18n"
import { typeset } from "@/lib/typography"

/** What ADAF is and what it is for, with its head office, beside its legal facts. */
export function Identity({ locale, title }: Readonly<{ locale: Locale; title: string }>) {
  return (
    <Section id="identity">
      <div className="grid gap-12 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-7">
          <h2 id="identity-title" className="text-3xl md:text-4xl">
            {title}
          </h2>
          <p className="mt-8 text-2xl leading-snug text-ink md:text-3xl">{typeset(IDENTITY.definition[locale])}</p>
          <p className="mt-6 text-lg leading-relaxed">{typeset(IDENTITY.purpose[locale])}</p>
          <figure className="mt-10">
            <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
              <Image
                src={BUILDING_PHOTO.src}
                alt={BUILDING_PHOTO.alt[locale]}
                fill
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted-ink">{typeset(IDENTITY.officeCaption[locale])}</figcaption>
          </figure>
        </div>
        <dl className="border-b border-line md:col-span-4 md:col-start-9 md:self-end">
          {IDENTITY.facts.map((fact) => (
            <div key={fact.label.en} className="border-t border-line py-4">
              <dt className="text-sm text-muted-ink">{fact.label[locale]}</dt>
              <dd className="mt-1 text-lg font-semibold text-ink">{typeset(fact.value[locale])}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
