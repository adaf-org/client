import Image from "next/image"
import { Button } from "@/components/ui/button"
import { AboutIntro } from "@/types"

interface AboutIntroSectionProps {
  data: AboutIntro
}

export function AboutIntroSection({ data }: Readonly<AboutIntroSectionProps>) {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <Image
              src={data.image.url}
              alt={data.image.alt ?? data.title}
              width={600}
              height={500}
              className="rounded-lg object-cover w-full h-auto"
            />
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-primary font-semibold text-sm uppercase tracking-wide">{data.tagline}</p>
              <h2 className="text-3xl md:text-4xl font-bold">{data.title}</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {data.description}
            </p>
            <Button asChild variant="default" size="lg">
              <a href={data.cta_button.href}>{data.cta_button.label}</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}