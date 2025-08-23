import Image from "next/image"
import { Button } from "@/components/ui/button"
import type { Section } from "@/types"

interface HeroSectionProps {
  hero: Section
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                {hero.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {hero.description}
              </p>
            </div>
          </div>
          
          {hero.image && (
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <Image
                  src={hero.image.url}
                  alt={hero.image.alt || "About hero image"}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
