import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { ProductSection } from "@/types"

interface ProductSectionProps {
  product: ProductSection
}

export function ProductSection({ product }: ProductSectionProps) {
  return (
    <section className="py-20">
      <div className="container px-4 mx-auto">
        <Tabs defaultValue={product.tabs[0]?.href || "0"} className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-12">
            {product.tabs.map((tab, index) => (
              <TabsTrigger key={index} value={tab.href}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {product.tabs.map((tab, tabIndex) => (
            <TabsContent key={tabIndex} value={tab.href}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {product.products.map((productItem, index) => (
                  <Card key={index} className="group hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="relative w-16 h-16 flex-shrink-0">
                          <Image
                            src={productItem.logo.url}
                            alt={productItem.logo.alt || "Product logo"}
                            fill
                            className="object-contain"
                          />
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {productItem.description}
                      </p>
                      
                      <Button asChild variant="outline" className="w-full">
                        <Link href={productItem.cta_button.href}>
                          {productItem.cta_button.label}
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
