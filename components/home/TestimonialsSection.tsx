import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Grâce à ADAF, notre coopérative a pu accéder au financement et améliorer nos rendements agricoles. C'est un vrai changement de vie pour nos familles.",
    author: "M. Eric Pierre, Agriculteur MC - Baham",
    location: "Baham",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-bold">Our Satisfied Clients</h2>
        </div>
        <div className="max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <Quote className="w-12 h-12 text-primary mx-auto mb-6" />
                <blockquote className="text-lg md:text-xl italic text-muted-foreground mb-6 leading-relaxed">
                  &ldquo;{testimonial.quote}&dquo;
                </blockquote>
                <div className="space-y-1">
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
