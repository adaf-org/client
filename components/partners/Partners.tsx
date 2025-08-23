import { Navbar, Footer } from "@/components/global"
import { 
  HeroSection, 
  ProductSection, 
  BrandSection 
} from "@/components/partners"
import type { GlobalData, PartnersData, Language } from "@/types"

interface PartnersProps {
  globalData: GlobalData
  partnersData: PartnersData
  languages: Language[]
  currentLocale: string
}

export function Partners({ globalData, partnersData, languages, currentLocale }: Readonly<PartnersProps>) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar header={globalData.header} languages={languages} currentLocale={currentLocale} />
      <main className="flex-1">
        {partnersData.hero && <HeroSection hero={partnersData.hero} />}
        {partnersData.product && <ProductSection product={partnersData.product} />}
        {partnersData.brand && <BrandSection brand={partnersData.brand} />}
      </main>
      <Footer footer={globalData.footer} />
    </div>
  )
}
