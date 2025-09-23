import { Card, CardContent } from "@/components/ui/card"
import { TypographyH1, TypographyLead } from "@/components/ui/typography"
import type { Section } from "@/types"
import { PLACEHOLDER_IMAGE } from "@/lib/contants"
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect"
import Image from "next/image"
import { getHighlightedTitleParts } from "@/lib/utils"

interface HeroSectionProps {
  hero: Section
}

export function HeroSection({ hero }: Readonly<HeroSectionProps>) {
  return (
    <section className="relative py-16 md:py-24 pb-0 md:pb-0 space-y-12 overflow-hidden">
      <BackgroundRippleEffect />
      <Card className="relative z-10 border-0 shadow-none bg-transparent p-0 container mx-auto">
        <CardContent className="p-4 md:p-0 grid items-center justify-center md:text-center space-y-6">
          <TypographyH1 className="text-2xl md:text-3xl lg:text-5xl font-bold leading-tight w-full">
            {getHighlightedTitleParts(hero.title, { mode: 'indices', indices: [1, 3, 5] }).map((p, i) => (
              <span key={i} className={p.isWord && p.highlight ? 'text-primary' : undefined}>{p.text}</span>
            ))}
          </TypographyH1>
          <TypographyLead className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            {hero.description}
          </TypographyLead>
        </CardContent>
      </Card>
      {hero.image && (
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
          </CardContent>
        </Card>
      )}
    </section>
  );
}
