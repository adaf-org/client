"use client"
import { BlogCard } from "./BlogCard"
import { BlogPost } from "@/types"
import { usePagination } from "@/hooks/usePagination"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

interface BlogGridProps {
  posts: BlogPost[]
  locale?: string
}

export function BlogGrid({ posts, locale = "en" }: Readonly<BlogGridProps>) {
  const {
    currentPage,
    totalPages,
    currentItems,
    handlePageChange,
    getPageNumbers,
    canGoPrevious,
    canGoNext
  } = usePagination({
    totalItems: posts.length,
    itemsPerPage: 3
  })

  const currentPosts = currentItems(posts)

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {currentPosts.map((post) => (
            <BlogCard 
              key={`blog-post-${post.id}`} 
              post={post} 
              locale={locale} 
            />
          ))}
        </div>
        
        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination className="mt-8">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    if (canGoPrevious) {
                      handlePageChange(currentPage - 1)
                    }
                  }}
                  className={!canGoPrevious ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>
              
              {getPageNumbers.map((page, index) => (
                <PaginationItem key={index}>
                  {page === 'ellipsis' ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        handlePageChange(page as number)
                      }}
                      isActive={currentPage === page}
                    >
                      {page}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}
              
              <PaginationItem>
                <PaginationNext 
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    if (canGoNext) {
                      handlePageChange(currentPage + 1)
                    }
                  }}
                  className={!canGoNext ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </div>
    </section>
  )
}
