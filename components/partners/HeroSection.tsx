import Image from "next/image"
import { Button } from "@/components/ui/button"
import type { Hero } from "@/types"
import { PARTNERS_PAGE_IDS, PLACEHOLDER_IMAGE } from "@/lib/contants"
import { getHighlightedTitleParts } from "@/lib/utils"
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect"
import { LocalizedLink } from "@/components/global"
import { TypographyH1 } from "../ui/typography"

interface HeroSectionProps {
  hero: Hero
}

export function HeroSection({ hero }: Readonly<HeroSectionProps>) {

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden" id={PARTNERS_PAGE_IDS.HERO}>
      <BackgroundRippleEffect rows={15} />
      <div className="relative z-10 container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <TypographyH1 className="leading-tight font-bold tracking-tight">
                {getHighlightedTitleParts(hero.title, { mode: 'indices', indices: [1, 3] }).map((p, i) => (
                  <span key={i} className={p.isWord && p.highlight ? 'text-primary' : undefined}>{p.text}</span>
                ))}
              </TypographyH1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {hero.description}
              </p>
            </div>
            
            {hero.cta_button && (
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <LocalizedLink href={hero.cta_button.href ?? `#${PARTNERS_PAGE_IDS.PRODUCT}`}>
                  {hero.cta_button.label}
                </LocalizedLink>
              </Button>
            )}
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <Image
                src={hero.image.url ?? PLACEHOLDER_IMAGE}
                alt={hero.image.alt ?? "Partners hero image"}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
