import Image from "next/image"
import { CheckCircle } from "lucide-react"
import type { WhyChooseUs } from "@/types"
import { PLACEHOLDER_IMAGE } from "@/lib/contants"
import { getHighlightedTitleParts } from "@/lib/utils"

interface WhyChooseUsSectionProps {
  whyChooseUs: WhyChooseUs
}

export function WhyChooseUsSection({ whyChooseUs }: Readonly<WhyChooseUsSectionProps>) {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold">
                {getHighlightedTitleParts(whyChooseUs.title, { mode: 'indices', indices: [2, 4] }).map((p, i) => (
                  <span key={i} className={p.isWord && p.highlight ? 'text-primary' : undefined}>{p.text}</span>
                ))}
              </h2>
              <p className="text-lg text-muted-foreground">
                {whyChooseUs.description}
              </p>
            </div>
                <div className="mx-auto max-w-xl">
              <div className="bg-card ring-muted w-full rounded-2xl border px-4 py-2 shadow-sm ring-4 dark:ring-0 md:px-8 md:py-3">
                {whyChooseUs.benefits.map((benefit, index) => (
                  <details key={index} className="border-b border-dashed last:border-b-0 group">
                    <summary className="cursor-pointer list-none py-4 text-base hover:no-underline flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="font-medium transition-all duration-300 group-open:text-muted-foreground">
                        {benefit.title}
                      </span>
                    </summary>
                    {benefit.description && (
                      <div className="pb-5 pl-8 pr-1 text-base text-muted-foreground">
                        {benefit.description}
                      </div>
                    )}
                  </details>
                ))}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={whyChooseUs.image.url ?? PLACEHOLDER_IMAGE}
                alt={whyChooseUs.image.alt ?? "Why choose us"}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
