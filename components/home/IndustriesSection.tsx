import { GraduationCap, Heart, Users, Wheat } from "lucide-react"
import { Section } from "@/components/ds/Section"
import { LocalizedLink } from "@/components/global/LocalizedLink"
import { HOME_PAGE_IDS } from "@/lib/contants"
import { isPlaceholderHref } from "@/lib/utils"
import type { IndustrySectionData } from "@/types"
import { typeset } from "@/lib/typography"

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
  name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase()

/** Sectors ADAF works in, on the indigo ground; each icon sits in an Ndop lozenge. */
export function IndustriesSection({ data }: Readonly<IndustriesSectionProps>) {
  if (!data.industries?.length) return null

  return (
    <Section id={HOME_PAGE_IDS.INDUSTRIES} tone="indigo" title={typeset(data.title)} intro={typeset(data.description)}>
      <ul className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
        {data.industries.map((industry, index) => {
          const Icon = iconMap[normaliseIconName(industry.icon ?? "")] ?? Wheat
          return (
            <li key={`${industry.title}-${index}`} className="flex gap-5">
              <span aria-hidden="true" className="mt-1 flex size-12 shrink-0 rotate-45 items-center justify-center border-2 border-white/80">
                <Icon className="size-5 -rotate-45 text-white" />
              </span>
              <div>
                <h3 className="text-xl">{typeset(industry.title)}</h3>
                <p className="mt-2">{typeset(industry.description)}</p>
                {industry.cta && !isPlaceholderHref(industry.cta.href) && (
                  <LocalizedLink
                    href={industry.cta.href}
                    className="mt-4 inline-block font-semibold text-white underline decoration-2 underline-offset-4 hover:decoration-heart"
                  >
                    {industry.cta.label}
                  </LocalizedLink>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
