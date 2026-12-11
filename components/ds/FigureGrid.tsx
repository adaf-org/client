import { CountUp } from "@/components/ds/CountUp"
import { figureSuffix, type KeyFigure } from "@/lib/home-content"
import type { Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** Columns on wide screens, so rows come out full (2, 3, 4, 6, 9, 12 figures…). */
function figureColumns(count: number): string {
  if (count % 4 === 0) return "lg:grid-cols-4"
  if (count % 3 === 0 || count > 4) return "lg:grid-cols-3"
  return ""
}

interface FigureGridProps {
  figures: KeyFigure[]
  locale: Locale
  /** "brand" for a red section (white numbers), "light" elsewhere (red numbers). */
  tone?: "brand" | "light"
}

/** Key figures as a definition list: big number, label under it. */
export function FigureGrid({ figures, locale, tone = "light" }: Readonly<FigureGridProps>) {
  return (
    <dl className={cn("grid grid-cols-2 gap-x-8 gap-y-10", figureColumns(figures.length))}>
      {figures.map((figure) => (
        <div
          key={figure.label.en}
          className={cn("flex flex-col border-t pt-5", tone === "brand" ? "border-white/30" : "border-line")}
        >
          <dt className="order-2 mt-3 text-base">{figure.label[locale]}</dt>
          <dd
            className={cn(
              "order-1 text-4xl leading-none font-bold tracking-[-0.02em] tabular-nums md:text-5xl",
              tone === "brand" ? "text-white" : "text-brand",
            )}
          >
            <CountUp
              value={figure.value}
              locale={locale}
              decimals={figure.decimals}
              suffix={figureSuffix(figure, locale)}
              plain={figure.isYear}
              still
            />
          </dd>
        </div>
      ))}
    </dl>
  )
}
