import { describe, expect, it } from "vitest"
import cloudinaryLoader from "@/lib/cloudinary-loader"

const SRC = "https://res.cloudinary.com/daw6bzj8m/image/upload/v1756290515/post_image_19.jpg"

describe("cloudinaryLoader", () => {
  it("adds format, width and quality transformations", () => {
    expect(cloudinaryLoader({ src: SRC, width: 640 })).toBe(
      "https://res.cloudinary.com/daw6bzj8m/image/upload/f_auto,c_limit,w_640,q_auto/v1756290515/post_image_19.jpg",
    )
  })

  it("uses an explicit quality when a component sets one", () => {
    expect(cloudinaryLoader({ src: SRC, width: 1080, quality: 60 })).toContain("/upload/f_auto,c_limit,w_1080,q_60/")
  })

  it("points the site's own photos to their WebP copy at that width", () => {
    expect(cloudinaryLoader({ src: "/images/home/hero-1.jpg", width: 828 })).toBe("/images-opt/home/hero-1-828.webp")
    expect(cloudinaryLoader({ src: "/images/projects/mc2-1.JPEG", width: 64, quality: 90 })).toBe(
      "/images-opt/projects/mc2-1-64.webp",
    )
  })

  it("leaves other URLs unchanged", () => {
    expect(cloudinaryLoader({ src: "/images/logo.svg", width: 640 })).toBe("/images/logo.svg")
    expect(cloudinaryLoader({ src: "/placeholder.svg", width: 640 })).toBe("/placeholder.svg")
    expect(cloudinaryLoader({ src: "https://example.org/a.jpg", width: 640 })).toBe("https://example.org/a.jpg")
  })
})
