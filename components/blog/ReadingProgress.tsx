"use client"

import { useEffect, useRef, useState } from "react"

/**
 * A thin bar under the site header that fills as the article is read.
 * It follows the element with the given id (the article body), not the whole
 * page, so it is full when the text ends rather than at the footer.
 */
export function ReadingProgress({ targetId, label }: Readonly<{ targetId: string; label: string }>) {
  const [progress, setProgress] = useState(0)
  const frame = useRef(0)

  useEffect(() => {
    const target = document.getElementById(targetId)
    if (!target) return

    const update = () => {
      frame.current = 0
      const rect = target.getBoundingClientRect()
      const span = rect.height - window.innerHeight * 0.6
      const read = span > 0 ? (window.innerHeight * 0.4 - rect.top) / span : rect.top < 0 ? 1 : 0
      setProgress(Math.min(1, Math.max(0, read)))
    }
    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame.current)
    }
  }, [targetId])

  const percent = Math.round(progress * 100)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="pointer-events-none sticky top-[var(--navbar-height)] z-40 h-1 w-full bg-transparent"
    >
      <div className="h-full origin-left bg-heart" style={{ transform: `scaleX(${progress})` }} />
    </div>
  )
}
