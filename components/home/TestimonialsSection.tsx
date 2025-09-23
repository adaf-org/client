"use client"

import { TestimonialSectionData } from "@/types"
import { Badge } from "@/components/ui/badge"
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards"
import { TypographyH2 } from "@/components/ui/typography"
import { HOME_PAGE_IDS } from "@/lib/contants"
import { getHighlightedTitleParts } from "@/lib/utils"

interface TestimonialsSectionProps {
  data: TestimonialSectionData
}

export function TestimonialsSection({ data }: Readonly<TestimonialsSectionProps>) {
  const transformedTestimonials = data.testimonials.map((testimonial) => ({
    quote: testimonial.quote,
    name: testimonial.author_name,
    title: `${testimonial.author_role} • ${testimonial.author_location}`,
  }))

  return (
    <section className="py-20 bg-background" id={HOME_PAGE_IDS.TESTIMONIAL}>
      <div className="px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 text-sm font-semibold uppercase tracking-wide mb-4">
            {data.tagline}
          </Badge>
          <TypographyH2 className="text-4xl md:text-5xl font-bold mb-6 border-0 pb-0">
            {getHighlightedTitleParts(data.title, { mode: 'indices', indices: [1, 3] }).map((p, i) => (
              <span key={i} className={p.isWord && p.highlight ? 'text-primary' : undefined}>{p.text}</span>
            ))}
          </TypographyH2>
        </div>
        
        <div className="min-h-[12rem] rounded-md flex flex-col antialiased items-center justify-center relative overflow-hidden">
          <InfiniteMovingCards
            items={transformedTestimonials}
            direction="right"
            speed="slow"
            pauseOnHover={true}
            className="w-full"
          />
        </div>
      </div>
    </section>
  )
}
