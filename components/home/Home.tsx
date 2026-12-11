import type { Dictionary } from "@/lib/dictionaries"
import { FOUNDER } from "@/lib/founder"
import { FIELDS, type HomeImageSlot } from "@/lib/home-content"
import { homeImage, homeImageCredits } from "@/lib/home-images"
import type { Locale } from "@/lib/i18n"
import type { HomeData } from "@/types"
import { ExpertInsightsSection } from "./ExpertInsightsSection"
import { FieldsOfAction } from "./FieldsOfAction"
import { FiguresMosaic } from "./FiguresMosaic"
import { FlagshipSection } from "./FlagshipSection"
import { FounderTeaser } from "./FounderTeaser"
import { HeroSection } from "./HeroSection"
import { MissionStatement } from "./MissionStatement"
import { PhotoCredits } from "./PhotoCredits"

interface HomeProps {
  homeData: HomeData
  dict: Dictionary
  locale: Locale
}

/**
 * Home page. Hero and expert insights come from the CMS; mission, figures,
 * fields and MUFFA from lib/home-content.ts (ADAF's deck) until the CMS holds
 * them. Testimonials stay hidden until ADAF provides real, consented ones.
 */
export function Home({ homeData, dict, locale }: Readonly<HomeProps>) {
  const labels = dict.home
  const slots: HomeImageSlot[] = ["hero", "mosaic-1", "mosaic-2", ...FIELDS.map((field) => field.image), "flagship-muffa"]
  const fieldImages = Object.fromEntries(FIELDS.map((field) => [field.image, homeImage(field.image)]))

  return (
    <>
      {homeData.hero && (
        <HeroSection hero={homeData.hero} motto={labels.motto} image={homeImage("hero", homeData.hero.image?.url)} />
      )}
      <MissionStatement locale={locale} title={labels.mission_title} linkLabel={labels.mission_link} />
      <FiguresMosaic locale={locale} title={labels.figures_title} photos={[homeImage("mosaic-1"), homeImage("mosaic-2")]} />
      <FieldsOfAction locale={locale} title={labels.focus_title} intro={labels.fields_intro} images={fieldImages} />
      <FlagshipSection locale={locale} image={homeImage("flagship-muffa")} linkLabel={labels.flagship_link} />
      <FounderTeaser
        title={labels.founder_title}
        quote={dict.about.founder_quote}
        linkLabel={labels.founder_link}
        photoAlt={dict.about.founder_photo_alt.replace("{name}", FOUNDER.name)}
      />
      {homeData.expert_insight && <ExpertInsightsSection data={homeData.expert_insight} />}
      <PhotoCredits label={labels.photo_credits} source={labels.photo_credits_source} credits={homeImageCredits(slots)} />
    </>
  )
}
