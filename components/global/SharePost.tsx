"use client"

import { useState } from "react"
import { Share2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface SharePostProps {
  className?: string
  title?: string
  successMessage?: string
  tooltipText?: string
  url?: string
}

export function SharePost({ 
  className = "",
  title = "Share",
  successMessage = "Copied!",
  tooltipText = "Copy link to clipboard",
  url
}: Readonly<SharePostProps>) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    const shareUrl = url ?? `${window.location.origin}${window.location.pathname}`
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className={`h-8 w-8 p-0 hover:bg-accent ${className}`}
            onClick={copyToClipboard}
            aria-label={copied ? successMessage : title}
          >
            {copied ? (
              <Check className="h-4 w-4 text-background" />
            ) : (
              <Share2 className="h-4 w-4" />
            )}
            <span className="sr-only">{copied ? successMessage : title}</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{copied ? successMessage : tooltipText}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
