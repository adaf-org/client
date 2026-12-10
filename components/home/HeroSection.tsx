import NextImage from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TypographyH1, TypographyLead } from "@/components/ui/typography"
import type { Hero } from "@/types"
import { HOME_PAGE_IDS, PLACEHOLDER_IMAGE, ROUTES_PAGES } from "@/lib/contants"
import { LocalizedLink } from "@/components/global"
import { resolveHref } from "@/lib/utils"

interface HeroSectionProps {
  hero: Hero
}

export function HeroSection({ hero }: Readonly<HeroSectionProps>) {
  return (
    <section
      className="py-12 md:py-20"
      id={HOME_PAGE_IDS.HERO}
    >
      <Card className="border-0 shadow-none bg-transparent px-0 py-12 container mx-auto">
        <CardContent className="h-full px-6 md:px-8 grid place-content-center md:text-center space-y-8">
          <TypographyH1 className="font-bold leading-tight tracking-tight max-w-5xl mx-auto">
            {hero.title.split("&").map((part, index) => (
              <span key={index}>
                {index > 0 && <span className="text-primary">&</span>}
                {part}
              </span>
            ))}
          </TypographyH1>
          <TypographyLead className="text-base md:text-lg leading-relaxed max-w-[65ch] mx-auto text-muted-foreground">
            {hero.description}
          </TypographyLead>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            {hero.primary_button && (
              <Button
                asChild
                size="lg"
                className="text-base md:text-lg px-6 md:px-8 py-5"
                variant={"outline"}
              >
                <LocalizedLink
                  href={resolveHref(hero.primary_button.href, `#${HOME_PAGE_IDS.FOCUS_AREA}`)}
                >
                  {hero.primary_button.label}
                </LocalizedLink>
              </Button>
            )}
            {hero.secondary_button && (
              <Button asChild size="lg" className="text-base md:text-lg px-6 md:px-8 py-5">
                <LocalizedLink
                  href={resolveHref(hero.secondary_button.href, ROUTES_PAGES.PARTNERS)}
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
            alt={hero.image.alt ?? ""}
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
