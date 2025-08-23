import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Coins, Wheat, GraduationCap } from "lucide-react"
import { FocusArea } from "@/types"

interface FocusAreaSectionProps {
  data: FocusArea
}

// Icon mapping for focus areas
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "Microfinance & Community Banking": Coins,
  "Rural Development & Agriculture": Wheat,
  "Social & Educational Empowerment": GraduationCap,
}

export function FocusAreaSection({ data }: Readonly<FocusAreaSectionProps>) {
  return (
    <section className="py-16">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.home_areas.map((area, index) => {
            // Find matching icon based on title, fallback to Coins
            const IconComponent = Object.keys(iconMap).find(key => 
              area.title.toLowerCase().includes(key.toLowerCase().split(' ')[0])
            ) ? iconMap[Object.keys(iconMap).find(key => 
              area.title.toLowerCase().includes(key.toLowerCase().split(' ')[0])
            )!] : Coins
            
            return (
              <Card key={index} className="text-center border-0 shadow-none">
                <CardHeader className="space-y-4">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold text-primary">{area.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {area.description}
                  </CardDescription>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <a href={area.cta.href}>{area.cta.label}</a>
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
