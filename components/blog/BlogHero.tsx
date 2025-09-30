import { BlogPostsSection } from "@/types"
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect"
import { getHighlightedTitleParts } from "@/lib/utils"
import { TypographyH1, TypographyLead } from "@/components/ui/typography"

interface BlogHeroProps {
  data: BlogPostsSection
}

export function BlogHero({ data }: Readonly<BlogHeroProps>) {
  return (
    <section className="relative py-20 md:py-24 overflow-hidden">
      <BackgroundRippleEffect />
      <div className="relative z-10 container px-4 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <TypographyH1 className=" font-bold mb-6 max-w-6xl mx-auto">
            {getHighlightedTitleParts(data.title, { mode: 'indices', indices: [1, 3] }).map((p, i) => (
              <span key={i} className={p.isWord && p.highlight ? 'text-primary' : undefined}>{p.text}</span>
            ))}
          </TypographyH1>
          <TypographyLead className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            {data.description}
          </TypographyLead>
        </div>
      </div>
    </section>
  )
}
