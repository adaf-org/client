import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Calculate the estimated reading time for a given text
 * 
 * @param text - The text content to analyze
 * @returns A formatted string indicating the reading time (e.g., "3 min read")
 * 
 * @example
 * ```typescript
 * const blogContent = "Your long blog post content here..."
 * const readingTime = calculateReadingTime(blogContent)
 * console.log(readingTime) // "5 min read"
 * ```
 */
export function calculateReadingTime(text: string): string {
  const wordsPerMinute = 200
  const words = text.trim().split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  
  if (minutes === 1) {
    return "1 min read"
  }
  
  return `${minutes} min read`
}
