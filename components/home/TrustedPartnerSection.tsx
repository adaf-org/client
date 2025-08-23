import Image from "next/image"
import { Button } from "@/components/ui/button"

export function TrustedPartnerSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <Image
              src="/business-meeting-collaboration.png"
              alt="Trusted development partner"
              width={600}
              height={500}
              className="rounded-lg object-cover w-full h-auto"
            />
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-primary font-semibold text-sm uppercase tracking-wide">Since 1992</p>
              <h2 className="text-3xl md:text-4xl font-bold">A Trusted Development Partner Since 1992</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Founded in 1992, ADAF has worked to reduce poverty by promoting inclusive development across African
              communities. Through microfinance to cooperative farming, we&apos;ve partnered with local leaders to create
              real opportunities. Our approach blends fieldwork with research to support sustainable, locally led
              change.
            </p>
            <Button asChild variant="default" size="lg">
              <a href="/about">Learn More</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}