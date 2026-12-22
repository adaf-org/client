/**
 * The bank card's print: banknote-style security lines (guilloche) with a
 * rosette, and the gold chip. Drawn once on the server, decorative only.
 */

const WIDTH = 640
const HEIGHT = 400

/** Wavy lines across the card, each a little offset from the last, like the background of a banknote. */
function waves(): string[] {
  return Array.from({ length: 16 }, (_, i) => {
    const amplitude = 14 + (i % 5) * 4
    const phase = i * 0.42
    const baseline = 20 + i * 24
    const points: string[] = []
    for (let x = 0; x <= WIDTH; x += 8) {
      const y = baseline + amplitude * Math.sin(x / 42 + phase) * Math.cos(x / 167 - phase / 2)
      points.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`)
    }
    return points.join(" ")
  })
}

/** A spirograph rosette (hypotrochoid), the guilloché medallion of a banknote. */
function rosette(cx: number, cy: number, scale: number): string {
  const R = 10
  const r = 3.3
  const d = 6.2
  const points: string[] = []
  for (let step = 0; step <= 1320; step++) {
    const t = (step / 1320) * Math.PI * 2 * 33
    const x = (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t)
    const y = (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t)
    points.push(`${step === 0 ? "M" : "L"}${(cx + x * scale).toFixed(1)} ${(cy + y * scale).toFixed(1)}`)
  }
  return points.join(" ")
}

const WAVES = waves()
const ROSETTE = rosette(540, 250, 14)

export function Guilloche({ className }: Readonly<{ className?: string }>) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.7">
        {WAVES.map((d) => (
          <path key={d} d={d} />
        ))}
        <path d={ROSETTE} strokeWidth="0.5" />
      </g>
    </svg>
  )
}

/** The contact chip of a bank card, in gold. */
export function CardChip({ className }: Readonly<{ className?: string }>) {
  return (
    <svg viewBox="0 0 48 36" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <linearGradient id="card-chip-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dc9b" />
          <stop offset="0.55" stopColor="#d4ad5b" />
          <stop offset="1" stopColor="#b8893a" />
        </linearGradient>
      </defs>
      <rect x="0.5" y="0.5" width="47" height="35" rx="6" fill="url(#card-chip-gold)" stroke="#8f6a2a" strokeOpacity="0.5" />
      <g fill="none" stroke="#8f6a2a" strokeOpacity="0.55" strokeWidth="1">
        <path d="M0 12h15M0 24h15M33 12h15M33 24h15M15 0v36M33 0v36" />
        <rect x="15" y="9" width="18" height="18" rx="3" />
      </g>
    </svg>
  )
}
