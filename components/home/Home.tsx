import { Navbar, Footer } from "@/components/global"
import { TrustedPartnerSection, ServicesSection,TestimonialsSection,IndustriesSection, HeroSection, ExpertInsightsSection } from "@/components/home"
import type { GlobalData, HomeData, Language } from "@/types"

interface HomeProps {
  globalData: GlobalData
  homeData: HomeData
  languages: Language[]
  currentLocale: string
}

export function Home({ globalData, homeData, languages, currentLocale }: Readonly<HomeProps>) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar header={globalData.header} languages={languages} currentLocale={currentLocale} />
      <main className="flex-1">
        {homeData.hero && <HeroSection hero={homeData.hero} />}
        <TrustedPartnerSection />
        <ServicesSection />
        <TestimonialsSection />
        <IndustriesSection />
        <ExpertInsightsSection />
      </main>
      <Footer footer={globalData.footer} />
    </div>
  )
}
