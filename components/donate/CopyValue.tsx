"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

const subscribeNever = () => () => {}
const hasClipboard = () => Boolean(navigator.clipboard)

interface CopyValueProps {
  /** What is copied: the detail without its display spaces. */
  value: string
  /** "Copier : RIB", the button's full name for screen readers. */
  label: string
  /** "Copié : RIB", announced once copied. */
  copiedLabel: string
  /** "Copier", shown on the button. */
  buttonText: string
  /** "Copié", shown once copied. */
  copiedText: string
  /** On a dark surface (the bank card) or a light one (white, operator colours). */
  tone?: "light" | "dark"
}

const TONES = {
  light: "bg-white text-ink ring-ink/20 hover:bg-mist focus-visible:outline-ink",
  dark: "bg-white/10 text-white ring-white/40 hover:bg-white/20 focus-visible:outline-white",
} as const

/**
 * Copies one payment detail, so the donor does not retype a 23-digit RIB.
 * It sits on the value's line: the value wraps, the button stays beside it.
 * The button only appears once JavaScript runs (no clipboard without it);
 * the value stays on screen to read and select either way.
 */
export function CopyValue({ value, label, copiedLabel, buttonText, copiedText, tone = "light" }: Readonly<CopyValueProps>) {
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
      {/* Announced to screen readers; on screen the button says it too. */}
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
      {ready && (
        <button
          type="button"
          onClick={copy}
          aria-label={label}
          className={cn(
            "inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
            TONES[tone],
          )}
        >
          {copied ? (
            <Check aria-hidden="true" className="size-4" />
          ) : (
            <Copy aria-hidden="true" className="size-4" />
          )}
          <span aria-hidden="true">{copied ? copiedText : buttonText}</span>
        </button>
      )}
    </span>
  )
}
