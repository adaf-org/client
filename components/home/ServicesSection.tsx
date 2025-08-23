import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Coins, Wheat, GraduationCap } from "lucide-react"

const services = [
  {
    icon: Coins,
    title: "Microfinance & Community Banking",
    description:
      "Supporting financial inclusion through microfinance institutions (MFI) and cooperatives. We help ADAF women entrepreneurs, promotes financial inclusion, and helps improve the living conditions of families.",
    link: "/services/microfinance",
    buttonText: "Discover Our Microfinance Initiatives",
  },
  {
    icon: Wheat,
    title: "Rural Development & Agriculture",
    description:
      "Training farmers, building cooperatives, and improving agricultural techniques to increase productivity. Explore our Rural Development Programs",
    link: "/services/agriculture",
    buttonText: "Explore Our Rural Development Programs",
  },
  {
    icon: GraduationCap,
    title: "Social & Educational Empowerment",
    description: "Health, education, youth training, and women's empowerment programs across African communities.",
    link: "/services/education",
    buttonText: "Learn About Our Social Actions",
  },
]

export function ServicesSection() {
  return (
    <section className="py-16">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card key={index} className="text-center border-0 shadow-none">
                <CardHeader className="space-y-4">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold text-primary">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <a href={service.link}>{service.buttonText}</a>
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
