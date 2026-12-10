import Image from "next/image"
import { Button } from "@/components/ui/button"
import type { CTA } from "@/types"
import { GLOBAL_IDS, PLACEHOLDER_IMAGE, ROUTES_PAGES } from "@/lib/contants"
import { LocalizedLink } from "@/components/global"
import { resolveHref } from "@/lib/utils"

interface CTASectionProps {
  cta: CTA
  className?: string
}

export function CTASection({ cta, className = "" }: Readonly<CTASectionProps>) {
  return (
    <section className={`relative bg-primary dark:bg-accent text-primary-foreground dark:text-primary py-16 overflow-hidden ${className}`}>
      {cta.background_image && (
        <div className="absolute inset-0 z-0">
          <Image
            src={cta.background_image.url ?? PLACEHOLDER_IMAGE}
            alt=""
            fill
            className="object-cover opacity-20 dark:hidden"
          />
        </div>
      )}
      <div className="mx-auto container relative z-10 text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{cta.title}</h2>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto opacity-90">{cta.description}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="secondary" size="lg" className="bg-card text-primary">
            <LocalizedLink href={resolveHref(cta.primary_button.href, `#${GLOBAL_IDS.FOOTER}`)}>{cta.primary_button.label}</LocalizedLink>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
          >
            <LocalizedLink href={resolveHref(cta.secondary_button.href, ROUTES_PAGES.PARTNERS)}>{cta.secondary_button.label}</LocalizedLink>
          </Button>
        </div>
      </div>
    </section>
  )
}
