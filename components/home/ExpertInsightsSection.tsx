import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"

const insights = [
  {
    title: "How Rural Cooperatives Are Transforming Communities",
    description: "Explore how to leverage financial risks and business risks from the a suitable perspective.",
    image: "/business-team-meeting.png",
    date: "January 15, 2024",
    category: "Community Development",
  },
  {
    title: "Women and Microfinance: the MUFFA Model",
    description: "Unlock the potential of data-driven business making to enhance your business.",
    image: "/african-woman-entrepreneur.png",
    date: "January 10, 2024",
    category: "Microfinance",
  },
  {
    title: "The Importance of Farm Schools for Agricultural Self-Reliance",
    description: "Explore how to leverage financial risks and business risks from the a suitable perspective.",
    image: "/african-farmer-agriculture.png",
    date: "January 5, 2024",
    category: "Agriculture",
  },
]

export function ExpertInsightsSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Expert Insights</h2>
            <p className="text-muted-foreground">
              Stay informed with the latest trends, strategies, and expert perspectives
            </p>
          </div>
          <Button asChild variant="outline">
            <a href="/blog">View Articles</a>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image src={insight.image || "/placeholder.svg"} alt={insight.title} fill className="object-cover" />
              </div>
              <CardHeader className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{insight.date}</span>
                  <span>•</span>
                  <span className="text-primary">{insight.category}</span>
                </div>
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
