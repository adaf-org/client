import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/ds/Section"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import { HOME_PAGE_IDS, ROUTES_PAGES } from "@/lib/contants"
import { resolveHref } from "@/lib/utils"
import type { ExpertInsightSectionData } from "@/types"
import { typeset } from "@/lib/typography"

interface ExpertInsightsSectionProps {
  data: ExpertInsightSectionData
}

/** Short editorial pieces from ADAF's field experience. */
export function ExpertInsightsSection({ data }: Readonly<ExpertInsightsSectionProps>) {
  if (!data.insights?.length) return null

  return (
    <Section
      id={HOME_PAGE_IDS.EXPERT_INSIGHT}
      title={typeset(data.title)}
      intro={typeset(data.description)}
      aside={
        data.cta_button && (
          <Button asChild variant="outline">
            <LocalizedLink href={resolveHref(data.cta_button.href, ROUTES_PAGES.BLOG)}>{data.cta_button.label}</LocalizedLink>
          </Button>
        )
      }
    >
      <ul className="grid gap-12 md:grid-cols-3 md:gap-8">
        {data.insights.map((insight, index) => (
          <li key={`${insight.title}-${index}`}>
            <article>
              {insight.image?.url && (
                <div className="relative mb-5 aspect-[3/2] overflow-hidden rounded-md bg-mist">
                  <Image
                    src={insight.image.url}
                    alt={insight.image.alt ?? ""}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <h3 className="text-xl">{typeset(insight.title)}</h3>
              <p className="mt-3 text-muted-ink">{typeset(insight.description)}</p>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  )
}
