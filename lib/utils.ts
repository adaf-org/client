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

/**
 * Truncates text to fit within a specified number of lines with ellipsis
 * 
 * @param text - The text content to truncate
 * @param maxLines - Maximum number of lines to display (default: 2)
 * @returns CSS classes and styles for line clamping
 * 
 * @example
 * ```typescript
 * const titleClasses = getTruncatedTextClasses("Very long title that might overflow", 2)
 * // Returns classes for 2-line truncation with ellipsis
 * ```
 */
export function getTruncatedTextClasses(maxLines: number = 2): string {
  return `line-clamp-${maxLines} overflow-hidden text-ellipsis`
}

/**
 * Creates inline styles for text truncation when Tailwind line-clamp is not available
 * 
 * @param maxLines - Maximum number of lines to display (default: 2)
 * @returns Inline style object for text truncation
 */
export function getTruncatedTextStyles(maxLines: number = 2): React.CSSProperties {
  return {
    display: '-webkit-box',
    WebkitLineClamp: maxLines,
    WebkitBoxOrient: 'vertical' as const,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    wordWrap: 'break-word',
    hyphens: 'auto'
  }
}
