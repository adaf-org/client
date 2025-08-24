import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import type { CTA } from "@/types"
import { PLACEHOLDER_IMAGE } from "@/lib/contants"

interface CTASectionProps {
  cta: CTA
  className?: string
}

export function CTASection({ cta, className = "" }: Readonly<CTASectionProps>) {
  return (
    <section className={`relative bg-primary text-primary-foreground py-16 overflow-hidden ${className}`}>
      {cta.background_image && (
        <div className="absolute inset-0 z-0">
          <Image
            src={cta.background_image.url ?? PLACEHOLDER_IMAGE}
            alt={cta.background_image.alt ?? "placeholder image"}
            width={1920}
            height={1080}
            fill
            className="object-cover opacity-20"
          />
        </div>
      )}
      <div className="container relative z-10 text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{cta.title}</h2>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto opacity-90">{cta.description}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-100">
            <Link href={cta.primary_button.href}>{cta.primary_button.label}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
          >
            <Link href={cta.secondary_button.href}>{cta.secondary_button.label}</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
