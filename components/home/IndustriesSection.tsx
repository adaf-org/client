import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wheat, Heart, GraduationCap, Users } from "lucide-react"

const industries = [
  {
    icon: Wheat,
    title: "Agriculture & Livestock",
    description: "Supporting farmers through technical and cooperative microfinance.",
    subtitle: "We support rural initiatives",
  },
  {
    icon: Heart,
    title: "Community Health",
    description: "Creating healthy communities and promoting medicalization.",
    subtitle: "Promote our impact on health",
  },
  {
    icon: GraduationCap,
    title: "Education & Youth Training",
    description: "School support and educational training, university partnerships.",
    subtitle: "Learn our educational approach",
  },
  {
    icon: Users,
    title: "Women's Empowerment",
    description: "Microfinance (MUFFA), training and women's entrepreneurship.",
    subtitle: "Discover women and ADAF",
  },
]

export function IndustriesSection() {
  return (
    <section className="py-16">
      <div className="container px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">Sectors</p>
          <h2 className="text-3xl md:text-4xl font-bold">Industries We Serve</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => {
            const IconComponent = industry.icon
            return (
              <Card key={index} className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="space-y-4">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg font-bold">{industry.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-muted-foreground text-sm leading-relaxed">{industry.description}</p>
                  <p className="text-xs text-primary font-medium">{industry.subtitle}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
