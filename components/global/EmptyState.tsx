import { ReactNode } from "react"
import { Cloud, Search, TriangleAlert } from "lucide-react"
import { EmptyStateType, EmptyStateIcon } from "@/types"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  type?: EmptyStateType
  icon?: EmptyStateIcon
  title?: string
  message?: string
  children?: ReactNode
  actionLabel?: string
  onAction?: () => void
  className?: string
}

const iconMap = {
  [EmptyStateIcon.CLOUD]: Cloud,
  [EmptyStateIcon.SEARCH]: Search,
  [EmptyStateIcon.TRIANGLE_ALERT]: TriangleAlert,
}

const defaultMessages = {
  [EmptyStateType.NO_DATA]: {
    title: "No data available",
    message: "There's no content to display at the moment.",
  },
  [EmptyStateType.NO_RESULTS]: {
    title: "No results found",
    message: "Try adjusting your search or filters to find what you're looking for.",
  },
  [EmptyStateType.ERROR]: {
    title: "Something went wrong",
    message: "We encountered an error while loading the content.",
  },
  [EmptyStateType.LOADING]: {
    title: "Loading...",
    message: "Please wait while we fetch the content.",
  },
}

export function EmptyState({
  type = EmptyStateType.NO_DATA,
  icon = EmptyStateIcon.CLOUD,
  title,
  message,
  children,
  actionLabel,
  onAction,
  className = ""
}: EmptyStateProps) {
  const IconComponent = iconMap[icon]
  const defaultContent = defaultMessages[type]

  return (
    <div className={`text-center py-12 ${className}`}>
      <div className="flex justify-center mb-4">
        <IconComponent 
          className="h-16 w-16 text-muted-foreground/50" 
          strokeWidth={1}
        />
      </div>
      
      <h3 className="text-xl font-semibold mb-2">
        {title || defaultContent.title}
      </h3>
      
      <p className="text-muted-foreground mb-4 max-w-md mx-auto">
        {message || defaultContent.message}
      </p>
      
      {children && (
        <div className="mb-4">
          {children}
        </div>
      )}
      
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="outline">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
