import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"
import Image from "next/image"
import { TestimonialSectionData } from "@/types"

interface TestimonialsSectionProps {
  data: TestimonialSectionData
}

export function TestimonialsSection({ data }: Readonly<TestimonialsSectionProps>) {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">{data.tagline}</p>
          <h2 className="text-3xl md:text-4xl font-bold">{data.title}</h2>
        </div>
        <div className="max-w-4xl mx-auto">
          {data.testimonials.map((testimonial, index) => (
            <Card key={`testimonial-${testimonial.author_name}-${index}`} className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <Quote className="w-12 h-12 text-primary mx-auto mb-6" />
                <blockquote className="text-lg md:text-xl italic text-muted-foreground mb-6 leading-relaxed">
                  &ldquo;{testimonial.quote}&dquo;
                </blockquote>
                <div className="flex items-center justify-center space-x-4">
                  {testimonial.avatar && (
                    <Image
                      src={testimonial.avatar.url}
                      alt={testimonial.avatar.alt ?? testimonial.author_name}
                      width={60}
                      height={60}
                      className="rounded-full object-cover"
                    />
                  )}
                  <div className="space-y-1 text-left">
                    <p className="font-semibold">{testimonial.author_name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.author_role}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.author_location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
