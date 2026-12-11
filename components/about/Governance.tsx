import { Section } from "@/components/ds/Section"
import { GOVERNANCE } from "@/lib/about-content"
import type { Locale } from "@/lib/i18n"
import { typeset } from "@/lib/typography"

/** The four bodies that run ADAF, with their holder when known. */
export function Governance({ locale, title, intro }: Readonly<{ locale: Locale; title: string; intro: string }>) {
  return (
    <Section id="governance" tone="mist" title={title} intro={typeset(intro)}>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {GOVERNANCE.map((body) => (
          <li
            key={body.id}
            className="flex min-h-40 flex-col justify-between gap-6 border-t-4 border-brand bg-white p-6"
          >
            <h3 className="text-xl leading-tight">{typeset(body.name[locale])}</h3>
            {body.holder &&
              (body.anchor ? (
                <a href={`#${body.anchor}`} className="text-heart-ink underline underline-offset-4 hover:no-underline">
                  {typeset(body.holder[locale])}
                </a>
              ) : (
                <p className="text-muted-ink">{typeset(body.holder[locale])}</p>
              ))}
          </li>
        ))}
      </ul>
    </Section>
  )
}
