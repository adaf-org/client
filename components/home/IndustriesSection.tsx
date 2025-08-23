import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wheat, Heart, GraduationCap, Users } from "lucide-react"
import { IndustrySectionData } from "@/types"

interface IndustriesSectionProps {
  data: IndustrySectionData
}

// Icon mapping based on industry icon names from API
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Plant: Wheat,
  Health: Heart,
  Education: GraduationCap,
  Women: Users,
}

export function IndustriesSection({ data }: Readonly<IndustriesSectionProps>) {
  return (
    <section className="py-16">
      <div className="container px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">{data.tagline}</p>
          <h2 className="text-3xl md:text-4xl font-bold">{data.title}</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">{data.description}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.industries.map((industry, index) => {
            const IconComponent = iconMap[industry.icon] || Wheat
            return (
              <Card key={`industry-${industry.title.replace(/\s+/g, '-').toLowerCase()}-${index}`} className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="space-y-4">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg font-bold">{industry.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">{industry.description}</p>
                  <Button asChild variant="link" size="sm" className="text-xs p-0 h-auto">
                    <a href={industry.cta.href}>{industry.cta.label}</a>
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
