import { 
  HeroSection, 
  CommitmentStatisticsSection, 
  MissionSection, 
  VisionSection, 
  LeadershipTeamSection, 
  WhyChooseUsSection 
} from "@/components/about"
import type { AboutData } from "@/types"

interface AboutProps {
  aboutData: AboutData
}

export function About({ aboutData }: Readonly<AboutProps>) {
  return (
    <>
      {aboutData.hero && <HeroSection hero={aboutData.hero} />}
      {aboutData.commitment_statistics && <CommitmentStatisticsSection statistics={aboutData.commitment_statistics} />}
      {aboutData.mission && <MissionSection mission={aboutData.mission} />}
      {aboutData.vision && <VisionSection vision={aboutData.vision} />}
      {aboutData.leadership_team && <LeadershipTeamSection team={aboutData.leadership_team} />}
      {aboutData.why_choose_us && <WhyChooseUsSection whyChooseUs={aboutData.why_choose_us} />}
    </>
  )
}
