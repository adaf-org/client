import { cn } from "@/lib/utils"

/**
 * Official platform marks (Simple Icons, CC0), drawn in the text colour: the
 * one-colour versions the platforms' brand guidelines allow. Decorative: the
 * link already carries the platform's name.
 */
const PATHS: Record<string, string> = {
  facebook:
    "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
}

/** The platform's mark, or nothing for a platform without one here. */
export function SocialIcon({ platform, className }: Readonly<{ platform: string; className?: string }>) {
  const path = PATHS[platform.trim().toLowerCase()]
  if (!path) return null
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={cn("size-5 shrink-0", className)}>
      <path d={path} />
    </svg>
  )
}
