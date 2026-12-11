"use client"

import Image from "next/image"
import { Pause, Play } from "lucide-react"
import { useCallback, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface HeroSlideshowProps {
  images: string[]
  labels: {
    region: string
    pause: string
    play: string
    /** "Photo {n} of {total}" */
    goTo: string
  }
  className?: string
}

const INTERVAL_MS = 6000

/**
 * Hero photos that cross-fade every 6 s. WCAG 2.2.2: a visible pause button,
 * no autoplay when the visitor asked for reduced motion, and the show holds
 * while the pointer or keyboard focus is on its controls. The photos are
 * decorative (the title says what ADAF does), so they carry no alt text.
 */
export function HeroSlideshow({ images, labels, className }: Readonly<HeroSlideshowProps>) {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [held, setHeld] = useState(false)
  const count = images.length

  // Respect reduced motion: start paused (the visitor can still press play).
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!query.matches) return
    const frame = requestAnimationFrame(() => setPlaying(false))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (!playing || held || count < 2) return
    const timer = window.setTimeout(() => setCurrent((index) => (index + 1) % count), INTERVAL_MS)
    return () => window.clearTimeout(timer)
  }, [playing, held, current, count])

  const goTo = useCallback((index: number) => setCurrent(index), [])

  if (!count) return null

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={labels.region}
      className={cn("relative overflow-hidden bg-indigo", className)}
    >
      {images.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={index === 0}
          sizes="100vw"
          className={cn(
            "object-cover transition-opacity duration-1000 ease-out motion-reduce:transition-none",
            index === current ? "opacity-100" : "opacity-0",
          )}
        />
      ))}

      {count > 1 && (
        <div
          className="absolute right-4 bottom-4 flex items-center gap-1 rounded-full bg-white px-1.5 py-1 shadow-sm md:right-8 md:bottom-8"
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? labels.pause : labels.play}
            className="flex size-9 items-center justify-center rounded-full text-indigo hover:bg-mist"
          >
            {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
          </button>
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => goTo(index)}
              aria-label={labels.goTo.replace("{n}", String(index + 1)).replace("{total}", String(count))}
              aria-current={index === current ? "true" : undefined}
              className="group flex size-9 items-center justify-center rounded-full hover:bg-mist"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block h-2 rounded-full transition-all motion-reduce:transition-none",
                  index === current ? "w-6 bg-heart-ink" : "w-2 bg-indigo/40 group-hover:bg-indigo",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
