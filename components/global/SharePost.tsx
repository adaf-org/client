"use client"

import { useState } from "react"
import { Share2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SharePostProps {
  className?: string
  /** The button's accessible name. */
  title?: string
  /** Said and shown once the link is copied. */
  successMessage?: string
  /** Hint shown on hover (native title, no tooltip library). */
  tooltipText?: string
  url?: string
}

/** Copies the article's address; a live region announces the copy. */
export function SharePost({
  className,
  title = "Share",
  successMessage = "Copied!",
  tooltipText = "Copy link to clipboard",
  url,
}: Readonly<SharePostProps>) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    const shareUrl = url ?? `${window.location.origin}${window.location.pathname}`
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy: ", err)
    }
  }

  return (
    <span className="inline-flex items-center gap-2">
      <Button
        variant="ghost"
        size="sm"
        className={cn("h-8 w-8 p-0", className)}
        onClick={copyToClipboard}
        aria-label={title}
        title={tooltipText}
      >
        {copied ? (
          <Check aria-hidden="true" className="size-4 text-heart-ink" />
        ) : (
          <Share2 aria-hidden="true" className="size-4" />
        )}
      </Button>
      <span role="status" className="text-sm text-muted-ink">
        {copied ? successMessage : ""}
      </span>
    </span>
  )
}
