"use client"

import Image from "next/image"
import { motion, useInView, useReducedMotion } from "motion/react"
import { useDataSaver } from "@/components/global/useDataSaver"
import { Pause, Play } from "lucide-react"
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Live tiles, in the manner of the Windows 8 start screen: tiles fly in from
 * the right when the wall comes into view, then each one slides a new face up
 * (next photo, next line of text) at its own pace, so the wall never moves all
 * at once. A pause button stops them (WCAG 2.2.2); "reduce motion" keeps every
 * tile on its first face; tiles off screen do not cycle.
 */

/** Windows 8's own "fast out, slow in" feel for tile faces. */
const FACE_EASE = [0.1, 0.9, 0.2, 1] as const

const LiveTilesContext = createContext({ paused: false, still: false })

export function LiveTilesProvider({
  labels,
  className,
  children,
}: Readonly<{ labels: { pause: string; play: string }; className?: string; children: ReactNode }>) {
  const [paused, setPaused] = useState(false)
  // Data saver stops the tiles too: each turn would load another photo.
  const saver = useDataSaver()
  const still = (useReducedMotion() ?? false) || saver

  return (
    <LiveTilesContext.Provider value={{ paused, still }}>
      <div className={className}>
        {!still && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="mb-4 ml-auto flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold text-muted-ink hover:bg-white hover:text-ink"
          >
            {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
            {paused ? labels.play : labels.pause}
          </button>
        )}
        {children}
      </div>
    </LiveTilesContext.Provider>
  )
}

/** Index of the face to show, advancing every `interval` ms after `delay`, while the tile is on screen and not paused. */
function useCycle(count: number, interval: number, delay: number) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-10% 0px" })
  const { paused, still } = useContext(LiveTilesContext)
  const [face, setFace] = useState({ current: 0, previous: -1 })
  const running = inView && !paused && !still && count > 1

  useEffect(() => {
    if (!running) return
    let timer: ReturnType<typeof setInterval> | undefined
    const advance = () => setFace((f) => ({ current: (f.current + 1) % count, previous: f.current }))
    const start = setTimeout(() => {
      advance()
      timer = setInterval(advance, interval)
    }, delay)
    return () => {
      clearTimeout(start)
      if (timer) clearInterval(timer)
    }
  }, [running, count, interval, delay])

  return { ref, ...face, still }
}

/** Where a face sits: in view, gone up (the one just replaced), or waiting below. */
function facePosition(index: number, current: number, previous: number) {
  if (index === current) return { y: "0%", opacity: 1 }
  if (index === previous) return { y: "-100%", opacity: 1 }
  return { y: "100%", opacity: 0 }
}

/** Photo tile: slides the next photo up over the last. Decorative (alt ""), like the text beside it says. */
export function LivePhoto({
  photos,
  interval,
  delay,
  sizes,
  focus,
}: Readonly<{ photos: string[]; interval: number; delay: number; sizes: string; focus?: string }>) {
  const { ref, current, previous, still } = useCycle(photos.length, interval, delay)

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {photos.map((src, index) => (
        <motion.div
          key={src}
          className="absolute inset-0"
          initial={false}
          animate={facePosition(index, current, previous)}
          transition={{ duration: still ? 0 : 0.9, ease: FACE_EASE, opacity: { duration: index === current ? 0 : 0.9 } }}
          style={{ zIndex: index === current ? 2 : index === previous ? 1 : 0 }}
        >
          {/* Only the photos in play are requested: shown, leaving, or next. */}
          {(index === current || index === previous || (!still && index === (current + 1) % photos.length)) && (
            <Image src={src} alt="" fill sizes={sizes} className={cn("object-cover", index === 0 && focus)} />
          )}
        </motion.div>
      ))}
    </div>
  )
}

/**
 * Text that slides line after line, all lines stacked in one grid cell so the
 * tile keeps the height of the longest. Hidden from screen readers: pass the
 * same content as plain text in `srText`.
 */
export function LiveText({
  faces,
  interval,
  delay,
  srText,
  className,
}: Readonly<{ faces: ReactNode[]; interval: number; delay: number; srText: ReactNode; className?: string }>) {
  const { ref, current, previous, still } = useCycle(faces.length, interval, delay)

  return (
    <div ref={ref} className={className}>
      <div className="sr-only">{srText}</div>
      <div aria-hidden="true" className="grid overflow-hidden">
        {faces.map((face, index) => (
          <motion.div
            key={index}
            className="col-start-1 row-start-1"
            initial={false}
            animate={facePosition(index, current, previous)}
            transition={{ duration: still ? 0 : 0.75, ease: FACE_EASE }}
          >
            {face}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/** A grid tile that flies in from the right, turning slightly, the first time it comes into view. */
export function Tile({
  order,
  className,
  children,
}: Readonly<{ order: number; className?: string; children: ReactNode }>) {
  const saver = useDataSaver()
  const still = (useReducedMotion() ?? false) || saver

  return (
    <motion.div
      className={className}
      initial={still ? false : { opacity: 0, x: 80, rotateY: -12 }}
      whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.7, ease: FACE_EASE, delay: order * 0.06 }}
      style={{ transformPerspective: 1200 }}
    >
      {children}
    </motion.div>
  )
}
