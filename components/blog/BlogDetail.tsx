import { BlogPost } from "@/types"
import Image from "next/image"
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { Badge } from "@/components/ui/badge"
import { SharePost } from "@/components/global"
import { calculateReadingTime } from "@/lib/reading-time"
import { Clock } from "lucide-react"

interface BlogDetailProps {
  post: BlogPost
}

export function BlogDetail({ post }: Readonly<BlogDetailProps>) {

  return (
    <article className="py-16">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-12">
            <div className="mb-6">
              <Badge variant="secondary" className="mb-4">
                {post.tag}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                {post.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {post.description}
              </p>
            </div>
            
            {/* Author info */}
            <div className="flex items-center justify-between py-6 border-y border-border">
              <div className="flex items-center space-x-4">
                {post.author_image && (
                  <Image
                    src={post.author_image.url}
                    alt={post.author_image.alt ?? post.author_name}
                    width={60}
                    height={60}
                    className="rounded-full object-cover"
                  />
                )}
                <div>
                  <p className="font-semibold text-lg">{post.author_name}</p>
                  <p className="text-muted-foreground">Author</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">{calculateReadingTime(post.post_content)}</span>
                </div>
                <SharePost />
              </div>
            </div>
          </header>

          {/* Featured image */}
          {post.post_image && (
            <div className="relative h-96 md:h-[500px] mb-12 rounded-lg overflow-hidden">
              <Image
                src={post.post_image.url}
                alt={post.post_image.alt ?? post.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
            >
              {post.post_content}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </article>
  )
}
