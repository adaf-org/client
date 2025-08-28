import { BlogPostsSection } from "@/types"
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect"

interface BlogHeroProps {
  data: BlogPostsSection
}

export function BlogHero({ data }: Readonly<BlogHeroProps>) {
  return (
    <section className="relative py-20 md:py-24 overflow-hidden">
      <BackgroundRippleEffect />
      <div className="relative z-10 container px-4 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {data.title}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            {data.description}
          </p>
        </div>
      </div>
    </section>
  )
}
