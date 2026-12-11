import Image from "next/image"
import { Section } from "@/components/ds/Section"
import type { Dictionary } from "@/lib/dictionaries"
import { FOUNDER } from "@/lib/founder"
import type { Locale } from "@/lib/i18n"
import { typeset } from "@/lib/typography"

interface FounderSectionProps {
  dict: Dictionary
  locale: Locale
}

/** The founder: photo, short biography and quote (see lib/founder.ts). */
export function FounderSection({ dict, locale }: Readonly<FounderSectionProps>) {
  const labels = dict.about
  const bio = FOUNDER.bio[locale]

  return (
    <Section id="founder" title={labels.founder_title}>
      <div className="grid gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5">
          {/* Phones: the photo runs edge to edge and tall; wide screens: a large portrait. */}
          <div
            className={`relative overflow-hidden bg-mist ${FOUNDER.photo ? "-mx-5 aspect-[3/4] sm:-mx-8 md:mx-0 md:aspect-[4/5] md:rounded-lg" : "mx-auto aspect-[4/5] max-w-56 rounded-lg md:max-w-none"}`}
          >
            {FOUNDER.photo ? (
              <Image
                src={FOUNDER.photo.url}
                alt={FOUNDER.photo.alt ?? labels.founder_photo_alt.replace("{name}", FOUNDER.name)}
                fill
                sizes="(min-width: 1200px) 480px, (min-width: 768px) 40vw, 100vw"
                className="object-cover object-top"
              />
            ) : (
              // Placeholder until ADAF sends the portrait: decorative only.
              <div aria-hidden="true" className="flex size-full items-center justify-center border border-dashed border-muted-ink/40 rounded-lg">
                <span className="text-6xl font-bold tracking-wide text-indigo/60">{FOUNDER.initials}</span>
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-7">
          <h3 className="text-2xl md:text-3xl">{FOUNDER.name}</h3>
          <p className="mt-1 text-lg text-muted-ink">{labels.founder_role}</p>
          {bio ? (
            <p className="mt-6 max-w-2xl text-lg">{typeset(bio)}</p>
          ) : (
            <p className="mt-6 max-w-2xl font-italic text-lg italic text-muted-ink">{labels.founder_bio_pending}</p>
          )}

          <figure className="mt-10 border-l-4 border-heart pl-6 md:pl-8">
            <span aria-hidden="true" className="block font-italic text-6xl leading-none text-heart">
              “
            </span>
            <blockquote className="-mt-5 font-italic text-xl leading-snug text-ink md:text-2xl">
              <p>{typeset(labels.founder_quote)}</p>
            </blockquote>
            <figcaption className="mt-4 font-semibold text-ink">{FOUNDER.name}</figcaption>
          </figure>
        </div>
      </div>
    </Section>
  )
}
