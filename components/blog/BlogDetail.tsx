import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { BlogPost } from "@/types"

interface BlogDetailProps {
  post: BlogPost
}

export function BlogDetail({ post }: Readonly<BlogDetailProps>) {
  // Format the content with proper line breaks and styling
  const formatContent = (content: string) => {
    return content.split('\n').map((paragraph, index) => {
      if (paragraph.trim() === '') return null
      
      // Handle quotes
      if (paragraph.includes('❝') && paragraph.includes('❞')) {
        return (
          <blockquote key={index} className="border-l-4 border-primary pl-6 py-4 my-6 italic text-lg bg-muted/30 rounded-r-lg">
            {paragraph.replace(/❝|❞/g, '')}
          </blockquote>
        )
      }
      
      // Handle headers (lines that end with colon and are short)
      if (paragraph.endsWith(':') && paragraph.length < 100) {
        return (
          <h3 key={index} className="text-xl font-semibold mt-8 mb-4 text-primary">
            {paragraph}
          </h3>
        )
      }
      
      // Handle bullet points
      if (paragraph.trim().startsWith('•') || paragraph.trim().startsWith('-')) {
        return (
          <li key={index} className="ml-6 mb-2">
            {paragraph.replace(/^[•-]\s*/, '')}
          </li>
        )
      }
      
      // Regular paragraphs
      return (
        <p key={index} className="mb-4 leading-relaxed text-muted-foreground">
          {paragraph}
        </p>
      )
    }).filter(Boolean)
  }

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
            <div className="flex items-center space-x-4 py-6 border-y border-border">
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
            <div className="space-y-4">
              {formatContent(post.post_content)}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
