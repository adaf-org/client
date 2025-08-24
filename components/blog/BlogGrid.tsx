import { BlogCard } from "./BlogCard"
import { BlogPost } from "@/types"

interface BlogGridProps {
  posts: BlogPost[]
  locale?: string
}

export function BlogGrid({ posts, locale = "en" }: Readonly<BlogGridProps>) {
  if (!posts || posts.length === 0) {
    return (
      <section className="py-16">
        <div className="container px-4 mx-auto">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">No blog posts available</h3>
            <p className="text-muted-foreground">Check back later for new content.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <BlogCard 
              key={`blog-post-${post.id}`} 
              post={post} 
              locale={locale} 
            />
          ))}
        </div>
      </div>
    </section>
  )
}
