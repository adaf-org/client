import { Card, CardContent } from "@/components/ui/card"
import { TypographyH1, TypographyLead } from "@/components/ui/typography"
import type { Section } from "@/types"
import { PLACEHOLDER_IMAGE } from "@/lib/contants"
import Image from "next/image"
import { getHighlightedTitleParts } from "@/lib/utils"

interface HeroSectionProps {
  hero: Section
}

export function HeroSection({ hero }: Readonly<HeroSectionProps>) {
  console.log("hero : ", hero);
  return (
    <section className="">
      <Card className="border-0 shadow-none bg-transparent px-0 py-12 container mx-auto">
        <CardContent className="h-full px-6 md:px-8 grid place-content-center md:text-center space-y-8">
          <TypographyH1 className="font-bold leading-tight tracking-tight max-w-5xl mx-auto">
            {getHighlightedTitleParts(hero.title, { mode: 'indices', indices: [1, 3, 5] }).map((p, i) => (
              <span key={i} className={p.isWord && p.highlight ? 'text-primary' : undefined}>{p.text}</span>
            ))}
          </TypographyH1>
          <TypographyLead className="text-base md:text-lg leading-relaxed max-w-[65ch] mx-auto text-muted-foreground">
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
