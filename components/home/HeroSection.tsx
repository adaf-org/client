import NextImage from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TypographyH1, TypographyLead } from "@/components/ui/typography"
import type { Hero } from "@/types"
import { HOME_PAGE_IDS, PLACEHOLDER_IMAGE, ROUTES_PAGES } from "@/lib/contants"
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect"
import { LocalizedLink } from "@/components/global"

interface HeroSectionProps {
  hero: Hero
}

export function HeroSection({ hero }: Readonly<HeroSectionProps>) {
  return (
    <section
      className="relative py-16 md:py-24 pb-0 md:pb-0 space-y-12 overflow-hidden"
      id={HOME_PAGE_IDS.HERO}
    >
      <BackgroundRippleEffect />
      <Card className="relative z-10 border-0 shadow-none bg-transparent p-0 container mx-auto">
        <CardContent className="p-4 md:p-0 grid items-center justify-center md:text-center space-y-6">
          <TypographyH1 className="font-bold leading-tight max-w-6xl mx-auto">
            {hero.title.split("&").map((part, index) => (
              <span key={index}>
                {index > 0 && <span className="text-primary">&</span>}
                {part}
              </span>
            ))}
          </TypographyH1>
          <TypographyLead className="text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            {hero.description}
          </TypographyLead>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            {hero.primary_button && (
              <Button
                asChild
                size="lg"
                className="text-lg px-8 py-6"
                variant={"outline"}
              >
                <LocalizedLink
                  href={
                    hero.primary_button.href || `#${HOME_PAGE_IDS.FOCUS_AREA}`
                  }
                >
                  {hero.primary_button.label}
                </LocalizedLink>
              </Button>
            )}
            {hero.secondary_button && (
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <LocalizedLink
                  href={hero.secondary_button.href || ROUTES_PAGES.PARTNERS}
                >
                  {hero.secondary_button.label}
                </LocalizedLink>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      <Card className="relative z-10 border-0 shadow-none bg-transparent p-0">
        <CardContent className="p-0">
          <NextImage
            src={hero.image.url ?? PLACEHOLDER_IMAGE}
            alt={hero.image.alt ?? "Hero image"}
            width={800}
            height={400}
            className="object-cover w-full h-[25rem]"
            priority
          />
        </CardContent>
      </Card>
    </section>
  );
}
