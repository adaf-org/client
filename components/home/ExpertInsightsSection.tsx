import { Button } from "@/components/ui/button"
import { ExpertInsightSectionData } from "@/types"
import { TypographyH2, TypographyP } from "@/components/ui/typography"
import { EvervaultCard, Icon } from "@/components/ui/evervault-card"
import { HOME_PAGE_IDS, ROUTES_PAGES } from "@/lib/contants"
import { getHighlightedTitleParts, resolveHref } from "@/lib/utils"
import { LocalizedLink } from "@/components/global"

interface ExpertInsightsSectionProps {
  data: ExpertInsightSectionData
}

export function ExpertInsightsSection({ data }: Readonly<ExpertInsightsSectionProps>) {
  return (
    <section className="py-16 bg-muted/30" id={HOME_PAGE_IDS.EXPERT_INSIGHT}>
      <div className="px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <TypographyH2 className="text-3xl md:text-4xl font-bold mb-2 border-0 pb-0">
              {getHighlightedTitleParts(data.title, { mode: 'indices', indices: [1, 3] }).map((p, i) => (
                <span key={i} className={p.isWord && p.highlight ? 'text-primary' : undefined}>{p.text}</span>
              ))}
            </TypographyH2>
            <TypographyP className="text-muted-foreground [&:not(:first-child)]:mt-0">
              {data.description}
            </TypographyP>
          </div>
          <Button asChild variant="outline" className="rounded-none">
            <LocalizedLink href={resolveHref(data.cta_button.href, ROUTES_PAGES.BLOG)}>{data.cta_button.label}</LocalizedLink>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-fr">
          {data.insights.map((insight, index) => (
            <div 
              key={`insight-${insight.title.replace(/\s+/g, '-').toLowerCase()}-${index}`}
              className="h-[16.5rem] md:h-[20rem] border border-black/[0.2] dark:border-white/[0.2] flex flex-col items-start gap-4 w-full mx-auto p-4 relative last:md:col-span-2 last:lg:col-span-1"
            >
              <Icon className="absolute h-6 w-6 -top-3 -left-3 dark:text-white text-black" />
              <Icon className="absolute h-6 w-6 -bottom-3 -left-3 dark:text-white text-black" />
              <Icon className="absolute h-6 w-6 -top-3 -right-3 dark:text-white text-black" />
              <Icon className="absolute h-6 w-6 -bottom-3 -right-3 dark:text-white text-black" />
              
              <EvervaultCard className="text-xs w-full h-[10rem] md:h-[13rem]" text={insight.title} contentClassName="h-auto w-auto mx-4" />
              
              <TypographyP className="dark:text-white text-black text-sm font-light w-full">
                  {insight.description}
              </TypographyP>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
