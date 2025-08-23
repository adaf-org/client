import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExpertInsightSectionData } from "@/types"

interface ExpertInsightsSectionProps {
  data: ExpertInsightSectionData
}

export function ExpertInsightsSection({ data }: Readonly<ExpertInsightsSectionProps>) {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">{data.title}</h2>
            <p className="text-muted-foreground">
              {data.description}
            </p>
          </div>
          <Button asChild variant="outline">
            <a href={data.cta_button.href}>{data.cta_button.label}</a>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.insights.map((insight, index) => (
            <Card key={`insight-${insight.title.replace(/\s+/g, '-').toLowerCase()}-${index}`} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image 
                  src={insight.image.url} 
                  alt={insight.image.alt ?? insight.title} 
                  fill 
                  className="object-cover" 
                />
              </div>
              <CardHeader className="space-y-2">
                <CardTitle className="text-xl leading-tight">{insight.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="leading-relaxed">{insight.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
