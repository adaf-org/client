import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TypographyH3, TypographyP } from "@/components/ui/typography"
import { FocusArea } from "@/types"

interface FocusAreaSectionProps {
  data: FocusArea
}

export function FocusAreaSection({ data }: Readonly<FocusAreaSectionProps>) {
  return (
    <section className="py-16 md:py-24 bg-muted/80">
      <div className="px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 lg:gap-8 justify-center items-center">
          {data.home_areas.map((area) => {
            return (
              <Card key={area.title} className="text-left border-0 shadow-none rounded-none bg-transparent p-0">
                <CardHeader className="space-y-6 p-0 md:pb-6">
                  <CardTitle className="p-0">
                    <TypographyH3 className="text-xl md:text-2xl font-bold text-primary/60 group-hover:text-primary/80 transition-colors leading-tight">
                      {area.title}
                    </TypographyH3>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-2 md:space-y-6">
                  <TypographyP className="text-muted-foreground leading-relaxed">
                    {area.description}
                  </TypographyP>
                  <Button asChild variant="link" className="p-0 h-auto text-primary font-semibold hover:text-primary/80">
                    <a href={area.cta.href} className="inline-flex items-center">
                      {area.cta.label}
                      <span className="ml-1">→</span>
                    </a>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
