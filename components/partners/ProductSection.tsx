import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs } from "@/components/ui/animated-tabs"
import type { Product, ProductSection as ProductSectionType } from "@/types"
import { PLACEHOLDER_IMAGE } from "@/lib/contants"

interface ProductSectionProps {
  product: ProductSectionType
}

const ProductContent = ({ productItem }: { productItem: Product }) => {
  return (
    <div className="w-full overflow-hidden relative h-full rounded-2xl p-10 text-xl md:text-4xl font-bold text-muted-foreground">
      <Card className="bg-transparent border-0 shadow-none">
        <CardContent className="p-6 border-0 shadow-none">
          <div className="flex items-center space-x-4 mb-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <Image
                src={productItem.logo.url ?? PLACEHOLDER_IMAGE}
                alt={productItem.logo.alt ?? "Product logo"}
                fill
                className="object-contain rounded-full"
              />
            </div>
          </div>
          <p className="text-sm font-normal mb-6">
            {productItem.description}
          </p>
          {productItem.cta_button && (
            <Button asChild variant="outline">
              <Link href={productItem.cta_button.href}>
                {productItem.cta_button.label}
              </Link>
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export function ProductSection({ product }: Readonly<ProductSectionProps>) {
  const tabs = product.tabs.map((tab, index) => ({
    title: tab.label,
    value: tab.label.toLowerCase(),
    content: <ProductContent productItem={product.products[index]} />,
  }))

  return (
    <section className="py-20">
      <div className="container px-4 mx-auto">
        <div className="h-[20rem] md:h-[25rem] [perspective:1000px] relative b flex flex-col max-w-5xl mx-auto w-full  items-start justify-start my-20">
          <Tabs tabs={tabs} containerClassName="" contentClassName="bg-muted group hover:shadow-lg transition-shadow " />
        </div>
      </div>
    </section>
  )
}
