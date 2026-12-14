"use client"

import { useEffect, useRef } from "react"
import { prefersStill } from "@/lib/data-saver"

interface CountUpProps {
  value: number
  locale: string
  decimals?: number
  suffix?: string
  /** No thousands separator (years). */
  plain?: boolean
  /** Skip the animation (years, or numbers that should not move). */
  still?: boolean
}

const DURATION_MS = 1400

/**
 * A key figure. The final number is in the HTML (readable without JavaScript
 * and by search engines); when it first scrolls into view it counts up once,
 * unless the visitor asked for reduced motion. Screen readers get the final
 * value only (the moving text is hidden from them).
 */
export function CountUp({ value, locale, decimals = 0, suffix = "", plain, still }: Readonly<CountUpProps>) {
  const ref = useRef<HTMLSpanElement>(null)
  const format = (n: number) =>
    new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: !plain,
    }).format(n) + suffix
  const final = format(value)

  useEffect(() => {
    const element = ref.current
    if (!element || still || prefersStill()) return
    // Only animate figures that start off-screen, so nothing visible jumps back to zero.
    if (element.getBoundingClientRect().top < window.innerHeight) return

    const formatter = new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: !plain,
    })
    element.textContent = formatter.format(0) + suffix
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / DURATION_MS)
          const eased = 1 - Math.pow(1 - progress, 3)
          element.textContent = formatter.format(value * eased) + suffix
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.textContent = formatter.format(value) + suffix
    }
  }, [value, locale, decimals, suffix, plain, still])

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {final}
      </span>
      <span className="sr-only">{final}</span>
    </>
  )
}
