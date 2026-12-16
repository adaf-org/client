"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

const subscribeNever = () => () => {}
const hasClipboard = () => Boolean(navigator.clipboard)

interface CopyValueProps {
  /** What is copied: the detail without its display spaces. */
  value: string
  /** "Copier : RIB". */
  label: string
  /** "Copié : RIB", announced once copied. */
  copiedLabel: string
}

/**
 * Copies one payment detail, so the donor does not retype a 23-digit RIB.
 * It sits on the value's line: the value wraps, the button stays beside it.
 * The button only appears once JavaScript runs (no clipboard without it);
 * the value stays on screen to read and select either way.
 */
export function CopyValue({ value, label, copiedLabel }: Readonly<CopyValueProps>) {
  const ready = useSyncExternalStore(subscribeNever, hasClipboard, () => false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2500)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
    } catch {
      // Refused (permissions, insecure page): the value is still there to select.
    }
  }

  return (
    <span className="inline-flex items-center">
      {/* Announced to screen readers; on screen the icon turns into a tick. */}
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
      {ready && (
        <Button type="button" variant="ghost" size="icon" onClick={copy} aria-label={label} title={label}>
          {copied ? (
            <Check aria-hidden="true" className="size-5 text-heart-ink" />
          ) : (
            <Copy aria-hidden="true" className="size-5" />
          )}
        </Button>
      )}
    </span>
  )
}
