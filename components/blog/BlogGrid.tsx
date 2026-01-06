"use client"
import { useState } from "react"
import { BlogCard } from "./BlogCard"
import { BlogFilter } from "./BlogFilter"
import { EmptyState } from "@/components/global"
import { BlogPost, BlogTagOptions, EmptyStateType, EmptyStateIcon } from "@/types"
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
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState('')

  const filterBlogPosts = (items: BlogPost[], search: string, tag: string): BlogPost[] => {
    return items.filter((post) => {
      const matchesSearch = !search || 
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.description.toLowerCase().includes(search.toLowerCase()) ||
        post.author_name.toLowerCase().includes(search.toLowerCase()) ||
        post.post_content.toLowerCase().includes(search.toLowerCase())
      
      const matchesTag = !tag || tag === BlogTagOptions.ALL || post.tag.toLowerCase() === tag.toLowerCase()
      
      return matchesSearch && matchesTag
    })
  }


  const {
    currentPage,
    totalPages,
    currentItems,
    handlePageChange,
    getPageNumbers,
    canGoPrevious,
    canGoNext,
    filteredCount,
    totalItems
  } = usePagination<BlogPost>({
    items: posts,
    filterOptions: {
      searchTerm,
      selectedTag,
      filterFn: filterBlogPosts
    }
  })

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
  }

  const handleTagChange = (tag: string) => {
    setSelectedTag(tag)
  }

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedTag('')
  }

  if (!posts || posts.length === 0) {
    return (
      <section className="py-16">
        <div className="container px-4 mx-auto">
          <EmptyState
            type={EmptyStateType.NO_DATA}
            icon={EmptyStateIcon.CLOUD}
            title="No blog posts available"
            message="Check back later for new content."
          />
        </div>
      </section>
    )
  }

  return (
    <section className="pb-16">
      <div className="container px-4 mx-auto">
        <BlogFilter
          posts={posts}
          searchTerm={searchTerm}
          selectedTag={selectedTag}
          filteredCount={filteredCount}
          totalItems={totalItems}
          onSearchChange={handleSearchChange}
          onTagChange={handleTagChange}
          onClearFilters={clearFilters}
        />

        {currentItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {currentItems.map((post) => (
              <BlogCard 
                key={`blog-post-${post.slug}`} 
                post={post} 
                locale={locale} 
              />
            ))}
          </div>
        ) : (
          <EmptyState
            type={EmptyStateType.NO_RESULTS}
            icon={EmptyStateIcon.SEARCH}
            title="No posts found"
            message={
              searchTerm || selectedTag 
                ? 'Try adjusting your filters to find more posts.'
                : 'No blog posts are available at the moment.'
            }
            actionLabel={(searchTerm || selectedTag) ? "Clear Filters" : undefined}
            onAction={(searchTerm || selectedTag) ? clearFilters : undefined}
          />
        )}
        
        {totalPages > 1 && (
          <Pagination className="mt-8">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  href={`#prev-${currentPage}`}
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
                <PaginationItem key={`${page}-${index}`}>
                  {page === 'ellipsis' ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink
                      href={`#page-${page}`}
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
                  href={`#next-${currentPage}`}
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
