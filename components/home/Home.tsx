import { FocusAreaSection, IndustriesSection, HeroSection, ExpertInsightsSection } from "@/components/home"
import type { HomeData } from "@/types"

interface HomeProps {
  homeData: HomeData
}

export function Home({ homeData }: Readonly<HomeProps>) {
  
  return (
    <>
      {homeData.hero && <HeroSection hero={homeData.hero} />}
      {homeData.focus_area && <FocusAreaSection data={homeData.focus_area} />}
      {/* Testimonials hidden until ADAF provides real, consented ones:
          {homeData.testimonial && <TestimonialsSection data={homeData.testimonial} />} */}
      {homeData.industrie && <IndustriesSection data={homeData.industrie} />}
      {homeData.expert_insight && <ExpertInsightsSection data={homeData.expert_insight} />}
    </>
  )
}
