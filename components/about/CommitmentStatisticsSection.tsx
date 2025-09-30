import { getHighlightedTitleParts } from "@/lib/utils"
import type { CommitmentStatistics } from "@/types"
import { TypographyH2 } from "../ui/typography"

interface CommitmentStatisticsSectionProps {
  statistics: CommitmentStatistics
}

export function CommitmentStatisticsSection({ statistics }: Readonly<CommitmentStatisticsSectionProps>) {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
        <div className="relative z-10 mx-auto max-w-3xl space-y-6 text-center">
          <TypographyH2 className="text-3xl font-semibold lg:text-4xl">
            {getHighlightedTitleParts(statistics.title, { mode: 'indices', indices: [2, 4] }).map((p, i) => (
              <span key={i} className={p.isWord && p.highlight ? 'text-primary' : undefined}>{p.text}</span>
            ))}
          </TypographyH2>
          {statistics.description && (
            <p className="text-muted-foreground">{statistics.description}</p>
          )}
        </div>

        <div className="grid gap-0.5 *:text-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {statistics.statistics.map((stat, index) => (
            <div key={index} className="rounded-md space-y-4 border py-12 first:md:col-span-2 first:lg:col-span-1 last:md:col-span-2 last:lg:col-span-1">
              <div className="text-5xl font-bold text-primary">{stat.value}</div>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
