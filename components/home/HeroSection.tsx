import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TypographyH1, TypographyLead } from "@/components/ui/typography"
import type { Hero } from "@/types"
import { PLACEHOLDER_IMAGE } from "@/lib/contants"

interface HeroSectionProps {
  hero: Hero
}

export function HeroSection({ hero }: Readonly<HeroSectionProps>) {
  return (
    <section className="py-16 md:py-24 space-y-12">
      <Card className="border-0 shadow-none bg-transparent p-0">
        <CardContent className="p-4 md:p-0 grid items-center justify-center md:text-center space-y-6">
          <TypographyH1 className="text-2xl md:text-3xl lg:text-5xl font-bold leading-tight">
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
          {hero.cta_button && (
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <a href={hero.cta_button.href}>{hero.cta_button.label}</a>
            </Button>
          )}
        </CardContent>
      </Card>
      <Card className="border-0 shadow-none bg-transparent p-0">
        <CardContent className="p-0">
          <Image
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
  )
}
