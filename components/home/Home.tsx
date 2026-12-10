import type { Dictionary } from "@/lib/dictionaries"
import type { HomeData } from "@/types"
import { ExpertInsightsSection } from "./ExpertInsightsSection"
import { FocusAreaSection } from "./FocusAreaSection"
import { HeroSection } from "./HeroSection"
import { IndustriesSection } from "./IndustriesSection"

interface HomeProps {
  homeData: HomeData
  dict: Dictionary
}

export function Home({ homeData, dict }: Readonly<HomeProps>) {
  return (
    <>
      {homeData.hero && <HeroSection hero={homeData.hero} motto={dict.home.motto} />}
      {homeData.focus_area && <FocusAreaSection data={homeData.focus_area} title={dict.home.focus_title} />}
      {/* Testimonials stay hidden until ADAF provides real, consented ones (CMS data kept). */}
      {homeData.industrie && <IndustriesSection data={homeData.industrie} />}
      {homeData.expert_insight && <ExpertInsightsSection data={homeData.expert_insight} />}
    </>
  )
}
