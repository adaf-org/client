import Image from "next/image"
import { Button } from "@/components/ui/button"
import type { Hero } from "@/types"

interface HeroSectionProps {
  hero: Hero
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="container px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              {hero.title.split("&").map((part, index) => (
                <span key={index}>
                  {index > 0 && <span className="text-primary">&</span>}
                  {part}
                </span>
              ))}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">{hero.description}</p>
            {hero.cta_button && (
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <a href={hero.cta_button.href}>{hero.cta_button.label}</a>
              </Button>
            )}
          </div>
          <div className="relative">
            <Image
              src={hero.image.url || "/placeholder.svg?height=600&width=800&query=professional woman working"}
              alt={hero.image.alt || "Hero image"}
              width={800}
              height={600}
              className="rounded-lg object-cover w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
