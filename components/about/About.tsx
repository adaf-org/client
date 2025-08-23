import { Navbar, Footer } from "@/components/global"
import { 
  HeroSection, 
  CommitmentStatisticsSection, 
  MissionSection, 
  VisionSection, 
  LeadershipTeamSection, 
  WhyChooseUsSection 
} from "@/components/about"
import type { GlobalData, AboutData, Language } from "@/types"

interface AboutProps {
  globalData: GlobalData
  aboutData: AboutData
  languages: Language[]
  currentLocale: string
}

export function About({ globalData, aboutData, languages, currentLocale }: Readonly<AboutProps>) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar header={globalData.header} languages={languages} currentLocale={currentLocale} />
      <main className="flex-1">
        {aboutData.hero && <HeroSection hero={aboutData.hero} />}
        {aboutData.commitment_statistics && <CommitmentStatisticsSection statistics={aboutData.commitment_statistics} />}
        {aboutData.mission && <MissionSection mission={aboutData.mission} />}
        {aboutData.vision && <VisionSection vision={aboutData.vision} />}
        {aboutData.leadership_team && <LeadershipTeamSection team={aboutData.leadership_team} />}
        {aboutData.why_choose_us && <WhyChooseUsSection whyChooseUs={aboutData.why_choose_us} />}
      </main>
      <Footer footer={globalData.footer} />
    </div>
  )
}
