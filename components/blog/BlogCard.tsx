import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BlogPost } from "@/types"

interface BlogCardProps {
  post: BlogPost
  locale?: string
}

export function BlogCard({ post, locale = "en" }: Readonly<BlogCardProps>) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
      <Link href={`/${locale}/blog/${post.id}`}>
        <div className="relative h-48 overflow-hidden">
          {post.post_image && (
            <Image
              src={post.post_image.url}
              alt={post.post_image.alt ?? post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          )}
          <div className="absolute top-4 left-4">
            <Badge variant="secondary" className="bg-white/90 text-primary">
              {post.tag}
            </Badge>
          </div>
        </div>
        <CardHeader className="space-y-3">
          <CardTitle className="text-xl leading-tight group-hover:text-primary transition-colors">
            {post.title}
          </CardTitle>
          <CardDescription className="line-clamp-3 leading-relaxed">
            {post.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-3">
            {post.author_image && (
              <Image
                src={post.author_image.url}
                alt={post.author_image.alt ?? post.author_name}
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
            )}
            <div>
              <p className="font-medium text-sm">{post.author_name}</p>
              <p className="text-xs text-muted-foreground">Author</p>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
