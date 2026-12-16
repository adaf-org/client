"use client"

import Image from "next/image"
import { Pause, Play } from "lucide-react"
import { useCallback, useEffect, useState } from "react"
import { prefersStill } from "@/lib/data-saver"
import { cn } from "@/lib/utils"
import { useDataSaver } from "@/components/global/useDataSaver"

interface HeroSlideshowProps {
  images: string[]
  /** object-position by photo URL; photos not listed are centred. */
  focus?: Record<string, string>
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
 *
 * A photo is only requested once it is shown, or is next while the show plays;
 * in data-saver mode the show starts paused, so only the first one loads.
 */
export function HeroSlideshow({ images, focus, labels, className }: Readonly<HeroSlideshowProps>) {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [held, setHeld] = useState(false)
  const [shown, setShown] = useState<readonly number[]>([0])
  const saver = useDataSaver()
  const count = images.length

  // Reduced motion or data saver: start paused (the visitor can still press
  // play), and pause when data saver is turned on.
  useEffect(() => {
    if (!prefersStill()) return
    const frame = requestAnimationFrame(() => setPlaying(false))
    return () => cancelAnimationFrame(frame)
  }, [saver])

  const goTo = useCallback((index: number) => {
    setCurrent(index)
    setShown((list) => (list.includes(index) ? list : [...list, index]))
  }, [])

  useEffect(() => {
    if (!playing || held || count < 2) return
    const timer = window.setTimeout(() => goTo((current + 1) % count), INTERVAL_MS)
    return () => window.clearTimeout(timer)
  }, [playing, held, current, count, goTo])

  const next = (current + 1) % count

  if (!count) return null

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={labels.region}
      className={cn("relative overflow-hidden bg-brand", className)}
    >
      {images.map((src, index) =>
        shown.includes(index) || (playing && index === next) ? (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            style={focus?.[src] ? { objectPosition: focus[src] } : undefined}
            className={cn(
              "object-cover transition-opacity duration-1000 ease-out motion-reduce:transition-none",
              index === current ? "opacity-100" : "opacity-0",
              // Data saver: only the first photo, which loads with the page anyway.
              index > 0 && "saver:hidden",
            )}
          />
        ) : null,
      )}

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
            className="flex size-9 items-center justify-center rounded-full text-ink hover:bg-mist"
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
                  index === current ? "w-6 bg-heart-ink" : "w-2 bg-ink/40 group-hover:bg-ink",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
