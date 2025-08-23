import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import type { WhyChooseUs } from "@/types"

interface WhyChooseUsSectionProps {
  whyChooseUs: WhyChooseUs
}

export function WhyChooseUsSection({ whyChooseUs }: WhyChooseUsSectionProps) {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold">
                {whyChooseUs.title}
              </h2>
              <p className="text-lg text-muted-foreground">
                {whyChooseUs.description}
              </p>
            </div>
            
            <div className="space-y-4">
              {whyChooseUs.benefits.map((benefit, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-2">
                          {benefit.title}
                        </h3>
                        {benefit.description && (
                          <p className="text-muted-foreground">
                            {benefit.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={whyChooseUs.image.url}
                alt={whyChooseUs.image.alt || "Why choose us"}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
