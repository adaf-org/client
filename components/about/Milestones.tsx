import { Section } from "@/components/ds/Section"
import { MILESTONES } from "@/lib/about-content"
import type { Locale } from "@/lib/i18n"
import { typeset } from "@/lib/typography"

/**
 * Dated milestones on a rail: vertical on phones, horizontal from medium
 * screens, with the site's diamond as the marker.
 */
export function Milestones({ locale, title, intro }: Readonly<{ locale: Locale; title: string; intro: string }>) {
  return (
    <Section id="history" title={title} intro={typeset(intro)}>
      <ol className="md:grid md:grid-cols-5">
        {MILESTONES.map((milestone) => (
          <li
            key={milestone.year}
            className="relative border-l-2 border-line pb-10 pl-8 last:pb-0 md:border-t-2 md:border-l-0 md:pt-10 md:pr-8 md:pb-0 md:pl-0"
          >
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[7px] size-3 rotate-45 bg-heart md:-top-[7px] md:left-0"
            />
            <h3 className="text-4xl text-brand tabular-nums md:text-5xl">{milestone.year}</h3>
            <p className="mt-3 leading-relaxed">{typeset(milestone.text[locale])}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
