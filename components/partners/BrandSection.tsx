import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import type { BrandSection } from "@/types"

interface BrandSectionProps {
  brand: BrandSection
}

export function BrandSection({ brand }: Readonly<BrandSectionProps>) {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">
            {brand.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {brand.description}
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8">
          {brand.brands.map((brandItem, index) => (
            <Card key={index} className="group hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="relative w-20 h-20 mb-4">
                  <Image
                    src={brandItem.logo.url}
                    alt={brandItem.logo.alt || brandItem.name}
                    fill
                    className="object-contain grayscale group-hover:grayscale-0 transition-all"
                  />
                </div>
                <h3 className="font-medium text-sm">
                  {brandItem.name}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
