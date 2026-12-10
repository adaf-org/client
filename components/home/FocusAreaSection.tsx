import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TypographyH3, TypographyP } from "@/components/ui/typography"
import { FocusArea } from "@/types"
import { HOME_PAGE_IDS } from "@/lib/contants"
import { LocalizedLink } from "@/components/global"
import { isPlaceholderHref } from "@/lib/utils"

interface FocusAreaSectionProps {
  data: FocusArea
}

export function FocusAreaSection({ data }: Readonly<FocusAreaSectionProps>) {
  return (
    <section className="py-16 md:py-24 bg-muted/30" id={HOME_PAGE_IDS.FOCUS_AREA}>
      <div className="px-2 sm:px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 lg:gap-8 justify-center items-center">
          {data.home_areas.map((area) => {
            return (
              <Card key={area.title} className="text-left flex-none border-0 shadow-none rounded-none bg-transparent p-0 w-full sm:w-auto">
                <CardHeader className="space-y-6 p-0 md:pb-6">
                  <CardTitle className="p-0">
                    <TypographyH3 className="text-lg sm:text-xl font-bold text-primary/60 group-hover:text-primary/80 transition-colors leading-tight">
                      {area.title}
                    </TypographyH3>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-2 md:space-y-6">
                  <TypographyP className="text-muted-foreground leading-relaxed">
                    {area.description}
                  </TypographyP>
                  {area.cta && !isPlaceholderHref(area.cta.href) && (
                    <LocalizedLink href={area.cta.href} className="inline-flex items-center h-auto text-primary font-semibold hover:text-primary/80">
                      {area.cta.label}
                      <span className="ml-1" aria-hidden="true">→</span>
                    </LocalizedLink>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
