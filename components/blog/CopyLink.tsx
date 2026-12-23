"use client"

import { Check, Link2 } from "lucide-react"
import { useState } from "react"

/** Copies the article's address; the button's name changes and is announced once copied. */
export function CopyLink({ url, label, done, className }: Readonly<{ url: string; label: string; done: string; className?: string }>) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard refused (insecure page, permissions): the address bar still has the link.
    }
  }

  return (
    <>
      <button type="button" onClick={copy} aria-label={copied ? done : label} title={copied ? done : label} className={className}>
        {copied ? <Check aria-hidden="true" className="size-[1.1rem] text-heart-ink" /> : <Link2 aria-hidden="true" className="size-[1.1rem]" />}
      </button>
      <span role="status" className="sr-only">
        {copied ? done : ""}
      </span>
    </>
  )
}
