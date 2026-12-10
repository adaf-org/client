import { Section } from "@/components/ds/Section"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import { HOME_PAGE_IDS } from "@/lib/contants"
import { isPlaceholderHref } from "@/lib/utils"
import type { FocusArea } from "@/types"
import { typeset } from "@/lib/typography"

interface FocusAreaSectionProps {
  data: FocusArea
  title: string
}

/** ADAF's main areas of action: equal columns, each opened by a red rule. */
export function FocusAreaSection({ data, title }: Readonly<FocusAreaSectionProps>) {
  if (!data.home_areas?.length) return null

  return (
    <Section id={HOME_PAGE_IDS.FOCUS_AREA} title={title}>
      <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
        {data.home_areas.map((area) => (
          <li key={area.title} className="border-t-[3px] border-heart pt-6">
            <h3 className="text-xl md:text-2xl">{typeset(area.title)}</h3>
            <p className="mt-3 text-muted-ink">{typeset(area.description)}</p>
            {area.cta && !isPlaceholderHref(area.cta.href) && (
              <LocalizedLink
                href={area.cta.href}
                className="mt-5 inline-block font-semibold text-indigo-700 underline decoration-2 underline-offset-4 hover:text-heart-ink"
              >
                {area.cta.label}
              </LocalizedLink>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
