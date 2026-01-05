"use client"
import { useMemo } from "react"
import { BlogPost } from "@/types"
import { BlogCard } from "./BlogCard"

interface BlogRecommendationsProps {
  currentPost: BlogPost
  allPosts: BlogPost[]
  locale?: string
  maxRecommendations?: number
  preferTagBased?: boolean
}

export function BlogRecommendations({
  currentPost,
  allPosts,
  locale = "en",
  maxRecommendations = 3,
  preferTagBased = true
}: Readonly<BlogRecommendationsProps>) {
  
  const recommendations = useMemo(() => {
    /**
     * Recommendation Algorithm Implementation:
     * 1. Filter Current Post: Excludes the currently viewed post
     * 2. Tag Matching: Finds posts with the same tag as current post
     * 3. Smart Fill: If not enough same-tag posts, adds random posts from other tags
     * 4. Randomization: Shuffles results to provide variety
     * 5. Limit Enforcement: Respects the maxRecommendations parameter (default: 3)
     */

    const otherPosts = allPosts.filter(post => post.id !== currentPost.id)
    
    if (otherPosts.length === 0) return []
    
    let recommendedPosts: BlogPost[] = []
    
    if (preferTagBased) {
      const sameTagPosts = otherPosts.filter(
        post => post.tag.toLowerCase() === currentPost.tag.toLowerCase()
      )
      
      if (sameTagPosts.length >= maxRecommendations) {
        recommendedPosts = sameTagPosts
          .sort(() => Math.random() - 0.5)
          .slice(0, maxRecommendations)
      } else {
        recommendedPosts = [...sameTagPosts]
        
        const remainingSlots = maxRecommendations - sameTagPosts.length
        const otherTagPosts = otherPosts
          .filter(post => post.tag.toLowerCase() !== currentPost.tag.toLowerCase())
          .sort(() => Math.random() - 0.5)
          .slice(0, remainingSlots)
        
        recommendedPosts = [...recommendedPosts, ...otherTagPosts]
      }
    } else {
      recommendedPosts = otherPosts
        .sort(() => Math.random() - 0.5)
        .slice(0, maxRecommendations)
    }
    
    return recommendedPosts
  }, [currentPost, allPosts, maxRecommendations, preferTagBased])

  if (recommendations.length === 0) {
    return null
  }

  return (
    <section className="mt-16 pt-12 border-t border-border">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          Recommended Articles
        </h2>
        <p className="text-muted-foreground">
          Continue reading with these related posts
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((post) => (
          <BlogCard
            key={`recommendation-${post.slug}`}
            post={post}
            locale={locale}
          />
        ))}
      </div>
    </section>
  )
}
