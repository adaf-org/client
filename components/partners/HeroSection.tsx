import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import type { Hero } from "@/types"
import { PARTNERS_PAGE_IDS, PLACEHOLDER_IMAGE } from "@/lib/contants"

interface HeroSectionProps {
  hero: Hero
}

export function HeroSection({ hero }: Readonly<HeroSectionProps>) {
  const renderTitle = (title: string) => {
    const m = title.match(/^(.*?)(\s*)(\S+)\s*$/)
    if (!m) return title
    const [, before, space, last] = m
    return (
      <>
        {before}
        {space}
        <span className="text-primary">{last}</span>
      </>
    )
  }

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden" id={PARTNERS_PAGE_IDS.HERO}>
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-2xl md:text-3xl lg:text-5xl leading-tight font-bold tracking-tight">
                {renderTitle(hero.title)}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {hero.description}
              </p>
            </div>
            
            {hero.cta_button && (
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link href={hero.cta_button.href ?? `#${PARTNERS_PAGE_IDS.PRODUCT}`}>
                  {hero.cta_button.label}
                </Link>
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
