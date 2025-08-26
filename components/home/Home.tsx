import { AboutIntroSection, FocusAreaSection, TestimonialsSection, IndustriesSection, HeroSection, ExpertInsightsSection } from "@/components/home"
import type { HomeData } from "@/types"

interface HomeProps {
  homeData: HomeData
}

export function Home({ homeData }: Readonly<HomeProps>) {
  // console.log("about_intro", homeData.about_intro);
  
  return (
    <>
      {homeData.hero && <HeroSection hero={homeData.hero} />}
      {/* {homeData.about_intro && <AboutIntroSection data={homeData.about_intro} />} */}
      {homeData.focus_area && <FocusAreaSection data={homeData.focus_area} />}
      {homeData.testimonial && <TestimonialsSection data={homeData.testimonial} />}
      {homeData.industrie && <IndustriesSection data={homeData.industrie} />}
      {homeData.expert_insight && <ExpertInsightsSection data={homeData.expert_insight} />}
    </>
  )
}
