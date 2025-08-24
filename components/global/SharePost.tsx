"use client"

import { useState } from "react"
import { Share2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SharePostProps {
  className?: string
}

export function SharePost({ className = "" }: Readonly<SharePostProps>) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}`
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
    <Button
      variant="ghost"
      size="sm"
      className={`h-8 w-8 p-0 hover:bg-muted ${className}`}
      onClick={copyToClipboard}
      title={copied ? "Copied!" : "Share post"}
    >
      {copied ? (
        <Check className="h-4 w-4 text-green-600" />
      ) : (
        <Share2 className="h-4 w-4" />
      )}
      <span className="sr-only">Share post</span>
    </Button>
  )
}
