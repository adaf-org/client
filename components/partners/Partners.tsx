import { 
  HeroSection, 
  ProductSection, 
  BrandSection 
} from "@/components/partners"
import type { PartnersData } from "@/types"

interface PartnersProps {
  partnersData: PartnersData
}

export function Partners({ partnersData }: Readonly<PartnersProps>) {
  return (
    <>
      {partnersData.hero && <HeroSection hero={partnersData.hero} />}
      {partnersData.product && <ProductSection product={partnersData.product} />}
      {partnersData.brand && <BrandSection brand={partnersData.brand} />}
    </>
  )
}
