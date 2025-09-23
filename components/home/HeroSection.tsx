import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TypographyH1, TypographyLead } from "@/components/ui/typography"
import type { Hero } from "@/types"
import { HOME_PAGE_IDS, PLACEHOLDER_IMAGE, ROUTES_PAGES } from "@/lib/contants"
import Link from "next/link"
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect"
import { PixelatedCanvas } from "@/components/ui/pixelated-canvas"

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
          <TypographyH1 className="text-2xl md:text-3xl lg:text-5xl font-bold leading-tight w-full">
            {hero.title.split("&").map((part, index) => (
              <span key={index}>
                {index > 0 && <span className="text-primary">&</span>}
                {part}
              </span>
            ))}
          </TypographyH1>
          <TypographyLead className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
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
                <Link
                  href={
                    hero.primary_button.href || `#${HOME_PAGE_IDS.FOCUS_AREA}`
                  }
                >
                  {hero.primary_button.label}
                </Link>
              </Button>
            )}
            {hero.secondary_button && (
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link
                  href={hero.secondary_button.href || ROUTES_PAGES.PARTNERS}
                >
                  {hero.secondary_button.label}
                </Link>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      <Card className="relative z-10 border-0 shadow-none bg-transparent p-0">
        <CardContent className="p-0">
          <Image
            src={hero.image.url ?? PLACEHOLDER_IMAGE}
            alt={hero.image.alt ?? "Hero image"}
            width={800}
            height={400}
            className="object-cover w-full h-[25rem]"
            priority
          />
          {/* <PixelatedCanvas
            src={hero.image.url ?? PLACEHOLDER_IMAGE}
            height={400}
            cellSize={4}
            dotScale={0.9}
            shape="square"
            backgroundColor="transparent"
            dropoutStrength={0.1}
            responsive
            interactive
            distortionStrength={0.15}
            distortionRadius={180}
            distortionMode="repel"
            followSpeed={0.2}
            jitterStrength={2}
            jitterSpeed={1}
            sampleAverage
            className="w-full rounded-none bg-primary/45"
          /> */}
        </CardContent>
      </Card>
    </section>
  );
}
