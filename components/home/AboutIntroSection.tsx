import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { TypographyH2, TypographyP } from "@/components/ui/typography"
import { AboutIntro } from "@/types"
import { PLACEHOLDER_IMAGE } from "@/lib/contants"

interface AboutIntroSectionProps {
  data: AboutIntro
}

export function AboutIntroSection({ data }: Readonly<AboutIntroSectionProps>) {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Card className="border-0 shadow-none bg-transparent p-0">
            <CardContent className="p-0">
              <Image
                src={data.image.url ?? PLACEHOLDER_IMAGE}
                alt={data.image.alt ?? data.title}
                width={600}
                height={500}
                className="object-cover w-full h-auto"
                priority
              />
            </CardContent>
          </Card>
          <Card className="border-0 shadow-none bg-transparent p-0">
            <CardContent className="p-4 lg:p-0 space-y-6">
              <div className="space-y-4">
                <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 text-sm font-semibold uppercase tracking-wide">
                  {data.tagline}
                </Badge>
                <TypographyH2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                  {data.title}
                </TypographyH2>
              </div>
              <TypographyP className="text-muted-foreground leading-relaxed text-lg">
                {data.description}
              </TypographyP>
              <Button asChild variant="default" size="lg" className="text-lg px-8 py-6">
                <a href={data.cta_button.href}>{data.cta_button.label}</a>
              </Button>
            </CardContent>
          </Card>
        </div>
    </section>
  )
}