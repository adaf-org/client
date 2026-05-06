import { BlogHero } from "./BlogHero"
import { BlogGrid } from "./BlogGrid"
import { BlogData } from "@/types"

interface BlogProps {
  blogData: BlogData
  locale?: string
}

export function Blog({ blogData, locale = "en" }: Readonly<BlogProps>) {
  if (!blogData?.pageData) {
    return (
      <div className="py-16">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Blog Unavailable</h1>
          <p className="text-muted-foreground">Unable to load blog content at this time.</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <BlogHero data={blogData.pageData} />
      <BlogGrid posts={blogData.posts ?? []} locale={locale} />
    </>
  )
}
