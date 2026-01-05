"use client"

import { BlogPost } from "@/types"
import Image from "next/image"
import ReactMarkdown, { Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { Badge } from "@/components/ui/badge"
import { SharePost } from "@/components/global"
import { calculateReadingTime } from "@/lib/utils"
import { ChevronLeft, Clock } from "lucide-react"
import {
  TypographyH1,
  TypographyH2,
  TypographyH3,
  TypographyH4,
  TypographyP,
  TypographyBlockquote,
  TypographyList,
  TypographyInlineCode,
  TypographyTable,
  TypographyTableHeader,
  TypographyTableBody,
  TypographyTableRow,
  TypographyTableHead,
  TypographyTableCell,
} from "@/components/ui/typography"
import { LocalizedLink } from "@/components/global"
import { Button } from "../ui/button"
import { useRouter } from "next/navigation"
import { BlogRecommendations } from "./BlogRecommendations"

interface BlogDetailProps {
  post: BlogPost
  allPosts?: BlogPost[]
  locale?: string
  labels?: {
    back: string
    author: string
    share_post: string
    share_post_link: string
    share_post_copied: string
  }
}

const markdownComponents: Components = {
    h1: ({ children }) => (
      <TypographyH1 className="mt-12 mb-6">
        {children}
      </TypographyH1>
    ),
    h2: ({ children }) => (
      <TypographyH2 className="mt-10 mb-5">
        {children}
      </TypographyH2>
    ),
    h3: ({ children }) => (
      <TypographyH3 className="mt-8 mb-4">
        {children}
      </TypographyH3>
    ),
    h4: ({ children }) => (
      <TypographyH4 className="mt-6 mb-3">
        {children}
      </TypographyH4>
    ),
    h5: ({ children }) => (
      <h5 className="text-lg font-semibold text-foreground mt-6 mb-3 leading-tight">
        {children}
      </h5>
    ),
    h6: ({ children }) => (
      <h6 className="text-base font-semibold text-foreground mt-6 mb-3 leading-tight">
        {children}
      </h6>
    ),
    p: ({ children }) => (
      <TypographyP>
        {children}
      </TypographyP>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-foreground">
        {children}
      </strong>
    ),
    em: ({ children }) => (
      <em className="italic text-foreground">
        {children}
      </em>
    ),
    blockquote: ({ children }) => (
      <TypographyBlockquote className="border-primary bg-muted/30 rounded-r-lg py-4">
        {children}
      </TypographyBlockquote>
    ),
    ul: ({ children }) => (
      <TypographyList>
        {children}
      </TypographyList>
    ),
    ol: ({ children }) => (
      <ol className="my-6 ml-6 list-decimal [&>li]:mt-2 text-foreground">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="leading-7">
        {children}
      </li>
    ),
    code: ({ children, className }) => {
      const isInline = !className;
      if (isInline) {
        return (
          <TypographyInlineCode>
            {children}
          </TypographyInlineCode>
        );
      }
      return (
        <code className={`${className} block bg-muted p-4 rounded text-sm font-mono overflow-x-auto my-6 border`}>
          {children}
        </code>
      );
    },
    pre: ({ children }) => (
      <pre className="bg-muted p-4 rounded overflow-x-auto my-6 border">
        {children}
      </pre>
    ),
    a: ({ href = "#", children, ...props }) => {
      const uniqueHref = href === "#" ? `#link-${Math.random().toString(36).slice(2, 9)}` : href;
      return (
        <LocalizedLink 
          href={uniqueHref as string} 
          className="text-primary hover:text-primary/80 underline underline-offset-4 transition-colors font-medium"
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          {children}
        </LocalizedLink>
      );
    },
    img: ({ src, alt }) => (
      <span className="block my-6 rounded-lg overflow-hidden">
        <Image
          src={typeof src === 'string' ? src : ''}
          alt={alt ?? "alternative text"}
          width={800}
          height={400}
          className="w-full h-auto object-cover"
        />
      </span>
    ),
    hr: () => (
      <hr className="border-border my-8" />
    ),
    table: ({ children }) => (
      <TypographyTable>
        {children}
      </TypographyTable>
    ),
    thead: ({ children }) => (
      <TypographyTableHeader>
        {children}
      </TypographyTableHeader>
    ),
    tbody: ({ children }) => (
      <TypographyTableBody>
        {children}
      </TypographyTableBody>
    ),
    tr: ({ children }) => (
      <TypographyTableRow>
        {children}
      </TypographyTableRow>
    ),
    th: ({ children }) => (
      <TypographyTableHead>
        {children}
      </TypographyTableHead>
    ),
    td: ({ children }) => (
      <TypographyTableCell>
        {children}
      </TypographyTableCell>
    ),
};

export function BlogDetail({ post, allPosts = [], locale = "en", labels }: Readonly<BlogDetailProps>) {
  const router = useRouter()
  const i18n = {
    back: labels?.back ?? "Back",
    author: labels?.author ?? "Author",
    share_post: labels?.share_post ?? "Share post",
    share_post_link: labels?.share_post_link ?? "Share post link",
    share_post_copied: labels?.share_post_copied ?? "Post link copied!",
  }
  return (
    <article className="py-16">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          <header className="mb-12">
            <div className="mb-6">
              <div className="flex justify-between items-end gap-4 mb-4">
              <Badge variant="secondary" className="">
                {post.tag}
              </Badge>
              <Button variant={'outline'} size={'sm'} onClick={() => router.back()} className="cursor-pointer">
                <ChevronLeft className="mr-1 h-4 w-4" />
                {i18n.back}
              </Button>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
                {post.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {post.description}
              </p>
            </div>
            
            <div className="flex items-center justify-between py-6 border-y border-border">
              <div className="flex items-center space-x-4">
                {post.author_image && (
                  <Image
                    src={post.author_image.url}
                    alt={post.author_image.alt ?? post.author_name}
                    width={60}
                    height={60}
                    className="rounded-full object-cover w-12 h-12"
                  />
                )}
                <div>
                  <p className="font-semibold text-lg">{post.author_name}</p>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span>{i18n.author}</span>
                    {post.published_at && (
                      <>
                        <span className="text-muted-foreground/50">•</span>
                        <time dateTime={post.published_at}>
                          {new Date(post.published_at).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </time>
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">{calculateReadingTime(post.post_content)}</span>
                </div>
                <SharePost 
                  title={i18n.share_post}
                  tooltipText={i18n.share_post_link}
                  successMessage={i18n.share_post_copied}
                />
              </div>
            </div>
          </header>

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

          <div className="prose prose-lg max-w-none prose-headings:font-semibold prose-headings:text-foreground prose-p:text-foreground prose-p:leading-relaxed prose-strong:text-foreground prose-a:text-primary prose-blockquote:border-primary prose-blockquote:bg-muted/30 prose-code:bg-muted prose-code:text-primary prose-pre:bg-muted prose-pre:border">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
              components={markdownComponents}
            >
              {post.post_content}
            </ReactMarkdown>
          </div>
          
          {allPosts.length > 0 && (
            <BlogRecommendations
              currentPost={post}
              allPosts={allPosts}
              locale={locale}
              maxRecommendations={3}
              preferTagBased={true}
            />
          )}
        </div>
      </div>
    </article>
  )
}
