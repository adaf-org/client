import { 
  HeroSection, 
  CommitmentStatisticsSection, 
  MissionSection, 
  VisionSection, 
  LeadershipTeamSection, 
  WhyChooseUsSection 
} from "@/components/about"
import type { AboutData } from "@/types"
import type { Dictionary } from "@/lib/dictionaries"

interface AboutProps {
  aboutData: AboutData
  dict: Dictionary
}

export function About({ aboutData, dict }: Readonly<AboutProps>) {
  return (
    <>
      {aboutData.hero && <HeroSection hero={aboutData.hero} />}
      {aboutData.commitment_statistics && <CommitmentStatisticsSection statistics={aboutData.commitment_statistics} />}
      {aboutData.mission && <MissionSection mission={aboutData.mission} />}
      {aboutData.vision && <VisionSection vision={aboutData.vision} />}
      {aboutData.leadership_team && <LeadershipTeamSection team={aboutData.leadership_team} dict={dict} />}
      {aboutData.why_choose_us && <WhyChooseUsSection whyChooseUs={aboutData.why_choose_us} />}
    </>
  )
}
