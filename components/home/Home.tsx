import type { Dictionary } from "@/lib/dictionaries"
import { FOUNDER } from "@/lib/founder"
import { FIELDS, HERO_FOCUS, HERO_SLIDES, INSIGHT_SLOTS } from "@/lib/home-content"
import { homeImage } from "@/lib/home-images"
import type { Locale } from "@/lib/i18n"
import type { HomeData } from "@/types"
import { ExpertInsightsSection } from "./ExpertInsightsSection"
import { FieldsOfAction } from "./FieldsOfAction"
import { FiguresMosaic } from "./FiguresMosaic"
import { FlagshipSection } from "./FlagshipSection"
import { FounderTeaser } from "./FounderTeaser"
import { HeroSection } from "./HeroSection"
import { MissionStatement } from "./MissionStatement"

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
  // The first slide falls back to the CMS hero image; missing slides are skipped.
  const heroImages = HERO_SLIDES.map((slot, index) => homeImage(slot, index === 0 ? homeData.hero?.image?.url : null))
    .filter((src): src is string => Boolean(src))
    .filter((src, index, all) => all.indexOf(src) === index)
  const heroFocus = Object.fromEntries(
    HERO_SLIDES.flatMap((slot) => {
      const src = homeImage(slot)
      const focus = HERO_FOCUS[slot]
      return src && focus ? [[src, focus]] : []
    }),
  )
  const fieldImages = Object.fromEntries(FIELDS.map((field) => [field.image, homeImage(field.image)]))

  return (
    <>
      {homeData.hero && (
        <HeroSection
          hero={homeData.hero}
          motto={labels.motto}
          images={heroImages}
          focus={heroFocus}
          slideshowLabels={{
            region: labels.slideshow_label,
            pause: labels.slideshow_pause,
            play: labels.slideshow_play,
            goTo: labels.slideshow_go_to,
          }}
        />
      )}
      <MissionStatement locale={locale} title={labels.mission_title} linkLabel={labels.mission_link} />
      <FiguresMosaic
        locale={locale}
        title={labels.figures_title}
        photos={[homeImage("mosaic-1"), homeImage("mosaic-2")]}
      />
      <FieldsOfAction
        locale={locale}
        title={labels.focus_title}
        intro={labels.fields_intro}
        projectsTitle={labels.fields_projects_title}
        projectsBody={labels.fields_projects_body}
        tileLabels={{ pause: labels.tiles_pause, play: labels.tiles_play }}
        images={fieldImages}
      />
      <FlagshipSection
        locale={locale}
        image={homeImage("flagship-muffa")}
        linkLabel={labels.flagship_link}
        mottoLabel={labels.muffa_motto_label}
      />
      <FounderTeaser
        title={labels.founder_title}
        quote={dict.about.founder_quote}
        linkLabel={labels.founder_link}
        photoAlt={dict.about.founder_photo_alt.replace("{name}", FOUNDER.name)}
      />
      {homeData.expert_insight && (
        <ExpertInsightsSection data={homeData.expert_insight} images={INSIGHT_SLOTS.map((slot) => homeImage(slot))} />
      )}
    </>
  )
}
