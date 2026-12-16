"use client"

import Image from "next/image"
import { useDataSaver } from "@/components/global/useDataSaver"
import { Pause, Play } from "lucide-react"
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react"
import { cn } from "@/lib/utils"

/**
 * Live tiles, in the manner of the Windows 8 start screen: tiles fly in from
 * the right when the wall comes into view, then each one slides a new face up
 * (next photo, next line of text) at its own pace, so the wall never moves all
 * at once. A pause button stops them (WCAG 2.2.2); "reduce motion" keeps every
 * tile on its first face; tiles off screen do not cycle.
 *
 * CSS transitions only (no animation library): about 35 KB of JavaScript less.
 */

/** Windows 8's own "fast out, slow in" feel for tile faces. */
const FACE_EASE = "cubic-bezier(0.1, 0.9, 0.2, 1)"

const REDUCE_MOTION = "(prefers-reduced-motion: reduce)"

/** The visitor's "reduce motion" setting; false while rendering on the server. */
function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(REDUCE_MOTION)
      query.addEventListener("change", onChange)
      return () => query.removeEventListener("change", onChange)
    },
    () => window.matchMedia(REDUCE_MOTION).matches,
    () => false,
  )
}

/** Whether the element is on screen (within the given root margin). */
function useInView(ref: RefObject<HTMLElement | null>, rootMargin: string) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, rootMargin])
  return inView
}

const LiveTilesContext = createContext({ paused: false, still: false })

export function LiveTilesProvider({
  labels,
  className,
  children,
}: Readonly<{ labels: { pause: string; play: string }; className?: string; children: ReactNode }>) {
  const [paused, setPaused] = useState(false)
  // Data saver stops the tiles too: each turn would load another photo.
  const saver = useDataSaver()
  const still = useReducedMotion() || saver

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
  const inView = useInView(ref, "-10% 0px")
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

/**
 * Where a face sits: in view, gone up (the one just replaced), or waiting
 * below. `seconds` is how long the move takes; the face coming in appears at
 * once on photos (`instantIn`) so it covers the one leaving.
 */
function faceStyle(
  index: number,
  current: number,
  previous: number,
  { seconds, still, instantIn = false }: { seconds: number; still: boolean; instantIn?: boolean },
): CSSProperties {
  const y = index === current ? "0%" : index === previous ? "-100%" : "100%"
  const opacity = index === current || index === previous ? 1 : 0
  const ms = Math.round(seconds * 1000)
  const opacityMs = instantIn && index === current ? 0 : ms
  return {
    transform: `translateY(${y})`,
    opacity,
    transition: still ? "none" : `transform ${ms}ms ${FACE_EASE}, opacity ${opacityMs}ms ${FACE_EASE}`,
  }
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
        <div
          key={src}
          className="absolute inset-0"
          style={{
            ...faceStyle(index, current, previous, { seconds: 0.9, still, instantIn: true }),
            zIndex: index === current ? 2 : index === previous ? 1 : 0,
          }}
        >
          {/* Only the photos in play are requested: shown, leaving, or next. */}
          {(index === current || index === previous || (!still && index === (current + 1) % photos.length)) && (
            <Image src={src} alt="" fill sizes={sizes} className={cn("object-cover", index === 0 && focus)} />
          )}
        </div>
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
          <div
            key={index}
            className="col-start-1 row-start-1"
            style={faceStyle(index, current, previous, { seconds: 0.75, still })}
          >
            {face}
          </div>
        ))}
      </div>
    </div>
  )
}

const TILE_HIDDEN: CSSProperties = { opacity: 0, transform: "perspective(1200px) translateX(80px) rotateY(-12deg)" }
const TILE_SHOWN: CSSProperties = { opacity: 1, transform: "perspective(1200px) translateX(0) rotateY(0deg)" }

/**
 * A grid tile that flies in from the right, turning slightly, the first time
 * it comes into view. It is only hidden once the script runs and finds it
 * below the screen, so without JavaScript every tile shows.
 */
export function Tile({
  order,
  className,
  children,
}: Readonly<{ order: number; className?: string; children: ReactNode }>) {
  const ref = useRef<HTMLDivElement>(null)
  const saver = useDataSaver()
  const still = useReducedMotion() || saver
  // "waiting": off screen, hidden until it arrives; "in": flown in (or never hidden).
  const [state, setState] = useState<"idle" | "waiting" | "in">("idle")

  useEffect(() => {
    const element = ref.current
    if (still || !element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState((s) => (s === "waiting" ? "in" : s))
          observer.disconnect()
        } else {
          setState((s) => (s === "idle" ? "waiting" : s))
        }
      },
      { rootMargin: "-15% 0px" },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [still])

  // Hiding is instant (no fade-out below the screen); only the flight in is animated.
  const style: CSSProperties | undefined =
    state === "idle" || still
      ? undefined
      : state === "waiting"
        ? TILE_HIDDEN
        : {
            ...TILE_SHOWN,
            transition: `opacity 700ms ${FACE_EASE} ${order * 60}ms, transform 700ms ${FACE_EASE} ${order * 60}ms`,
          }

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  )
}
