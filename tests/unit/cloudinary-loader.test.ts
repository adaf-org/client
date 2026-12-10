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

  it("leaves non-Cloudinary URLs unchanged", () => {
    expect(cloudinaryLoader({ src: "/placeholder.svg", width: 640 })).toBe("/placeholder.svg")
    expect(cloudinaryLoader({ src: "https://example.org/a.jpg", width: 640 })).toBe("https://example.org/a.jpg")
  })
})
