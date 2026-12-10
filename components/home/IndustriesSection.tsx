import { Button } from "@/components/ui/button"
import { Wheat, Heart, GraduationCap, Users } from "lucide-react"
import { IndustrySectionData } from "@/types"
import { Badge } from "../ui/badge"
import { GlowingEffect } from "../ui/glowing-effect"
import { TypographyH2, TypographyP, TypographyLarge, TypographyMuted } from "@/components/ui/typography"
import { HOME_PAGE_IDS } from "@/lib/contants"
import { getHighlightedTitleParts, isPlaceholderHref } from "@/lib/utils"
import { LocalizedLink } from "@/components/global"

interface IndustriesSectionProps {
  data: IndustrySectionData
}

// Keys are normalised (lowercase, no accents): the CMS stores the icon name
// translated per locale, e.g. "Plant" in English and "Plantes" in French.
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  plant: Wheat,
  plantes: Wheat,
  health: Heart,
  sante: Heart,
  education: GraduationCap,
  women: Users,
  femmes: Users,
}

const normaliseIconName = (name: string) =>
  name.normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase()

export function IndustriesSection({ data }: Readonly<IndustriesSectionProps>) {
  return (
    <div className="min-h-screen flex justify-center items-center py-12 px-6 bg-muted/30" id={HOME_PAGE_IDS.INDUSTRIES}>
      <div>
        <div className="text-center mb-8 sm:mb-14">
          <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 text-sm font-semibold uppercase tracking-wide mb-4">
            {data.tagline}
          </Badge>
          <TypographyH2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 border-0 pb-0">
            {getHighlightedTitleParts(data.title, { mode: 'indices', indices: [1, 3] }).map((p, i) => (
              <span key={i} className={p.isWord && p.highlight ? 'text-primary' : undefined}>{p.text}</span>
            ))}
          </TypographyH2>
          <TypographyP className="text-muted-foreground text-lg max-w-3xl mx-auto [&:not(:first-child)]:mt-0">{data.description}</TypographyP>
        </div>
        
        <div className="w-full max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
            {data.industries.map((industry, index) => {
              const IconComponent = iconMap[normaliseIconName(industry.icon ?? "")] ?? Wheat
              return (
                <div
                  key={`industry-${industry.title.replace(/\s+/g, '-').toLowerCase()}-${index}`}
                  className="text-center relative flex flex-col gap-2 bg-background border border-border px-6 py-8 hover:bg-muted/30 transition-colors duration-300"
                >
                  <GlowingEffect
                    disabled={false}
                    proximity={50}
                    spread={25}
                    blur={1}
                    borderWidth={1}
                    movementDuration={1.2}
                    className="opacity-80"
                  />
                  <div className="mx-auto w-12 h-12 bg-primary/10 text-primary-foreground rounded-[.5rem] flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <TypographyLarge className="text-lg font-semibold">{industry.title}</TypographyLarge>
                  <TypographyMuted className="mt-auto text-center max-w-md mx-auto [&:not(:first-child)]:mt-0">
                    {industry.description}
                  </TypographyMuted>
                  {industry.cta && !isPlaceholderHref(industry.cta.href) && (
                    <Button
                      asChild
                      variant="link"
                      className="text-sm text-primary hover:text-primary/80 p-0 font-normal w-auto"
                    >
                      <LocalizedLink href={industry.cta.href}>{industry.cta.label}</LocalizedLink>
                    </Button>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
