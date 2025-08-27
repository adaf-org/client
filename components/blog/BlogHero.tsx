import { BlogPostsSection } from "@/types"

interface BlogHeroProps {
  data: BlogPostsSection
}

export function BlogHero({ data }: Readonly<BlogHeroProps>) {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-muted/30">
      <div className="container px-4 mx-auto">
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
