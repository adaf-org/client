const TEXTURE_LAYERS = [
  {
    src: 'https://cdn.magicpatterns.com/uploads/3BDeFbnw7WVkUpLeboVJRL/Texture_1.svg',
    scale: 1.8,
    rotation: -8,
    opacity: 0.04,
    position: {
      top: '-15%',
      left: '-10%',
    },
    tint: '#D4C4A8', // soft brown
  },
  {
    src: 'https://cdn.magicpatterns.com/uploads/haCeKSA6RR6ETvDEFH9gH2/Texture_2.svg',
    scale: 1.5,
    rotation: 12,
    opacity: 0.06,
    position: {
      bottom: '-20%',
      right: '-15%',
    },
    tint: '#C4B5A0', // warm taupe
  },
  {
    src: 'https://cdn.magicpatterns.com/uploads/rZNCt5MoE9YZNyx3ZmJsut/Texture_3.svg',
    scale: 1.2,
    rotation: -5,
    opacity: 0.08,
    position: {
      top: '30%',
      left: '20%',
    },
    tint: '#E8DCC8', // beige
  },
  {
    src: 'https://cdn.magicpatterns.com/uploads/xAta1vPNy8aG9dLNATVxnH/Texture_4.svg',
    scale: 1.0,
    rotation: 3,
    opacity: 0.12,
    position: {
      top: '10%',
      right: '5%',
    },
    tint: '#D4C4A8', // soft brown
  },
]
export function TextureBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#faf8f547]">
      {/* Warm base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 30% 20%, rgba(245, 241, 232, 0.8) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(232, 220, 200, 0.6) 0%, transparent 50%)',
        }}
      />

      {/* Organic Texture Layers */}
      {TEXTURE_LAYERS.map((layer, index) => (
        <div
          key={index}
          className="absolute w-[120vw] h-[120vh] mix-blend-multiply"
          style={{
            ...layer.position,
            transform: `scale(${layer.scale}) rotate(${layer.rotation}deg)`,
            opacity: layer.opacity,
          }}
        >
          {/* Texture image */}
          <img
            src={layer.src}
            alt=""
            className="w-full h-full object-cover"
            style={{
              filter: `sepia(20%) saturate(80%) brightness(90%)`,
            }}
          />
          {/* Color tint overlay */}
          <div
            className="absolute inset-0 mix-blend-color"
            style={{
              backgroundColor: layer.tint,
            }}
          />
        </div>
      ))}

      {/* Subtle noise grain for texture */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.025] mix-blend-multiply">
        <filter id="organicNoise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.7"
            numOctaves="4"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#organicNoise)" />
      </svg>

      {/* Soft vignette for depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(212, 196, 168, 0.15) 100%)',
        }}
      />
    </div>
  )
}