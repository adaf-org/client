import { Card, CardContent } from "@/components/ui/card"
import type { CommitmentStatistics } from "@/types"

interface CommitmentStatisticsSectionProps {
  statistics: CommitmentStatistics
}

export function CommitmentStatisticsSection({ statistics }: Readonly<CommitmentStatisticsSectionProps>) {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">
            {statistics.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {statistics.description}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statistics.statistics.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-8">
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-lg font-medium text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
