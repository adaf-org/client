import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface EmptyStateProps {
  title: string
  message?: string
  /** Optional action (a button or link) shown under the message. */
  children?: ReactNode
  className?: string
}

/** What to show when a list has nothing to display: say why, and what to do next. */
export function EmptyState({ title, message, children, className }: Readonly<EmptyStateProps>) {
  return (
    <div className={cn("rounded-lg border border-dashed border-line bg-white px-6 py-14 text-center", className)}>
      <span aria-hidden="true" className="mx-auto mb-6 block size-4 rotate-45 bg-heart" />
      <h2 className="text-2xl">{title}</h2>
      {message && <p className="mx-auto mt-3 max-w-md text-muted-ink">{message}</p>}
      {children && <div className="mt-6">{children}</div>}
    </div>
  )
}
