import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs } from "@/components/ui/animated-tabs"
import type { Product, ProductSection as ProductSectionType } from "@/types"
import { PARTNERS_PAGE_IDS, PLACEHOLDER_IMAGE } from "@/lib/contants"
import { LocalizedLink } from "@/components/global"
import { isPlaceholderHref } from "@/lib/utils"

interface ProductSectionProps {
  product: ProductSectionType
}

const ProductContent = ({ productItem, name }: { productItem: Product; name: string }) => {
  return (
    <div className="w-full overflow-hidden relative h-full rounded-2xl py-10 sm:px-4 text-xl md:text-4xl font-bold text-muted-foreground">
      <Card className="bg-transparent border-0 shadow-none">
        <CardContent className="border-0 shadow-none">
          <div className="flex items-center gap-2 sm:gap-4 sm:mb-4">
            <div className="relative left-[calc(50%-2rem)] -top-8 w-16 h-16 flex-shrink-0">
              <Image
                src={productItem.logo.url ?? PLACEHOLDER_IMAGE}
                alt={productItem.logo.alt ?? name}
                fill
                className="object-contain rounded-full"
              />
            </div>
          </div>
          <p className="text-sm font-normal sm:mb-6">
            {productItem.description}
          </p>
          {productItem.cta_button && !isPlaceholderHref(productItem.cta_button.href) && (
            <Button asChild variant="outline">
              <LocalizedLink href={productItem.cta_button.href}>
                {productItem.cta_button.label}
              </LocalizedLink>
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
    content: <ProductContent productItem={product.products[index]} name={tab.label} />,
  }))

  return (
    <section className="" id={PARTNERS_PAGE_IDS.PRODUCT}>
      <div className="container px-4 pb-24 mx-auto border-t-1 border-accent">
        <div className="h-[29rem] sm:h-[25rem] [perspective:1000px] relative b flex flex-col max-w-5xl mx-auto w-full  items-start justify-start my-12">
          <Tabs tabs={tabs} contentClassName="bg-muted group hover:shadow-lg transition-shadow mt-16" />
        </div>
      </div>
    </section>
  )
}
