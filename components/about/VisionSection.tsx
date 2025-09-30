import Image from "next/image"
import type { Section } from "@/types"
import { getHighlightedTitleParts } from "@/lib/utils"
import { TypographyH2 } from "../ui/typography"

interface VisionSectionProps {
  vision: Section
}

export function VisionSection({ vision }: Readonly<VisionSectionProps>) {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <TypographyH2 className="text-3xl lg:text-4xl font-bold">
              {getHighlightedTitleParts(vision.title, { mode: 'index', index: 1 }).map((p, i) => (
                <span key={i} className={p.isWord && p.highlight ? 'text-primary' : undefined}>{p.text}</span>
              ))}
            </TypographyH2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {vision.description}
            </p>
          </div>
          
          {vision.image && (
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src={vision.image.url}
                  alt={vision.image.alt || "Vision image"}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
