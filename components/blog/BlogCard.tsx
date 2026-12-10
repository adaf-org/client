import Image from "next/image"
import Link from "next/link"
import { toLocale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BlogPost } from "@/types"
import { getTruncatedTextStyles, formatDate } from "@/lib/utils"

interface BlogCardProps {
  post: BlogPost
  locale?: string
}

export function BlogCard({ post, locale = "en" }: Readonly<BlogCardProps>) {
  const displayDate = formatDate(post.published_at ?? post.created_at, locale)
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group p-0">
      <Link href={href(toLocale(locale), "news", post.slug)}>
        <div className="relative h-56 overflow-hidden">
          {post.post_image && (
            <Image
              src={post.post_image.url}
              alt={post.post_image.alt ?? post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          )}
          <div className="absolute top-4 left-4">
            <Badge variant="secondary" className="bg-card/90 text-primary">
              {post.tag}
            </Badge>
          </div>
        </div>
        <div className="space-y-3 px-2 py-4">
          <p className="text-[.625rem] text-muted-foreground flex items-center justify-between"><span>{post.author_name}</span> <span>{displayDate}</span></p>
          <h3 
            className="text-base text-foreground text-center leading-tight group-hover:text-primary transition-colors"
            style={getTruncatedTextStyles(2)}
            title={post.title}
          >
            {post.title}
          </h3>
        </div>
      </Link>
    </Card>
  )
}
