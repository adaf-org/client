import type { CSSProperties } from "react"

/**
 * The warm paper texture of the previous site, fixed behind every page.
 * Sections with the "white" tone are transparent so it shows through;
 * coloured bands (brand, mist, ink) paint over it.
 */
const TEXTURE_LAYERS: {
  src: string
  scale: number
  rotation: number
  opacity: number
  position: CSSProperties
  tint: string
}[] = [
  {
    src: "https://cdn.magicpatterns.com/uploads/3BDeFbnw7WVkUpLeboVJRL/Texture_1.svg",
    scale: 1.8,
    rotation: -8,
    opacity: 0.04,
    position: { top: "-15%", left: "-10%" },
    tint: "#D4C4A8",
  },
  {
    src: "https://cdn.magicpatterns.com/uploads/haCeKSA6RR6ETvDEFH9gH2/Texture_2.svg",
    scale: 1.5,
    rotation: 12,
    opacity: 0.06,
    position: { bottom: "-20%", right: "-15%" },
    tint: "#C4B5A0",
  },
  {
    src: "https://cdn.magicpatterns.com/uploads/rZNCt5MoE9YZNyx3ZmJsut/Texture_3.svg",
    scale: 1.2,
    rotation: -5,
    opacity: 0.08,
    position: { top: "30%", left: "20%" },
    tint: "#E8DCC8",
  },
  {
    src: "https://cdn.magicpatterns.com/uploads/xAta1vPNy8aG9dLNATVxnH/Texture_4.svg",
    scale: 1,
    rotation: 3,
    opacity: 0.12,
    position: { top: "10%", right: "5%" },
    tint: "#D4C4A8",
  },
]

export function TextureBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#faf8f5] select-none"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(245, 241, 232, 0.8) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(232, 220, 200, 0.6) 0%, transparent 50%)",
        }}
      />

      {TEXTURE_LAYERS.map((layer) => (
        <div
          key={layer.src}
          className="absolute h-[120vh] w-[120vw] mix-blend-multiply"
          style={{
            ...layer.position,
            transform: `scale(${layer.scale}) rotate(${layer.rotation}deg)`,
            opacity: layer.opacity,
          }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${layer.src})`, filter: "sepia(20%) saturate(80%) brightness(90%)" }}
          />
          <div className="absolute inset-0 mix-blend-color" style={{ backgroundColor: layer.tint }} />
        </div>
      ))}

      <svg className="absolute inset-0 h-full w-full opacity-[0.025] mix-blend-multiply">
        <filter id="paper-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="4" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#paper-grain)" />
      </svg>

      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(212, 196, 168, 0.15) 100%)" }}
      />
    </div>
  )
}
