import { Button } from "@/components/ui/button"
import { Container } from "@/components/ds/Container"
import type { CTA } from "@/types"
import { GLOBAL_IDS, ROUTES_PAGES } from "@/lib/contants"
import { resolveHref } from "@/lib/utils"
import { typeset } from "@/lib/typography"
import { CTAPhoto } from "./CTAPhoto"
import { LocalizedLink } from "./LocalizedLink"

interface CTASectionProps {
  cta: CTA
  className?: string
}

/** Closing call to action shown above the footer (texts from the CMS, photo per page). */
export function CTASection({ cta, className = "" }: Readonly<CTASectionProps>) {
  return (
    <section aria-labelledby="cta-title" className={`bg-mist ${className}`}>
      <Container className="grid items-center gap-10 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-7">
          <h2 id="cta-title" className="max-w-xl text-3xl md:text-4xl">
            {typeset(cta.title)}
          </h2>
          {cta.description && <p className="mt-4 max-w-xl text-lg text-muted-ink">{typeset(cta.description)}</p>}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <LocalizedLink href={resolveHref(cta.primary_button.href, `#${GLOBAL_IDS.FOOTER}`)}>
                {cta.primary_button.label}
              </LocalizedLink>
            </Button>
            <Button asChild size="lg" variant="outline">
              <LocalizedLink href={resolveHref(cta.secondary_button.href, ROUTES_PAGES.PARTNERS)}>
                {cta.secondary_button.label}
              </LocalizedLink>
            </Button>
          </div>
        </div>
        {/* One photo per page (lib/cta-photos.ts) rather than the single CMS one. */}
        <CTAPhoto />
      </Container>
    </section>
  )
}
