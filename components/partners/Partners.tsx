import { 
  HeroSection, 
  ProductSection, 
  BrandSection 
} from "@/components/partners"
import type { PartnersData } from "@/types"
import type { Dictionary } from "@/lib/dictionaries"

interface PartnersProps {
  partnersData: PartnersData
  dict: Dictionary
}

export function Partners({ partnersData, dict }: Readonly<PartnersProps>) {
  return (
    <>
      {partnersData.hero && <HeroSection hero={partnersData.hero} />}
      {partnersData.product && <ProductSection product={partnersData.product} />}
      {partnersData.brand && <BrandSection brand={partnersData.brand} dict={dict} />}
    </>
  )
}
