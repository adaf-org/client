import { cn } from "@/lib/utils"

export interface Stat {
  value: string
  label: string
}

interface StatListProps {
  stats: Stat[]
  className?: string
}

/**
 * Key figures as a definition list: the number is in the HTML (no counting
 * animation needed to read it), each item opened by a heart-red rule.
 */
export function StatList({ stats, className }: Readonly<StatListProps>) {
  if (!stats.length) return null

  return (
    <dl className={cn("grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {stats.map((stat) => (
        <div key={`${stat.value}-${stat.label}`} className="flex flex-col-reverse gap-2 border-l-[3px] border-heart pl-5">
          <dt className="text-base text-muted-ink">{stat.label}</dt>
          <dd className="text-4xl font-bold tracking-[-0.02em] text-heart-ink tabular-nums md:text-5xl">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}
