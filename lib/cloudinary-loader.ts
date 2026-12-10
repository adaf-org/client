import type { ImageLoaderProps } from "next/image"

const CLOUDINARY_ORIGIN = "https://res.cloudinary.com/"
const UPLOAD_MARKER = "/image/upload/"

/**
 * next/image loader (next.config.ts `images.loaderFile`): Cloudinary resizes
 * and converts images on its CDN (f_auto picks AVIF/WebP per browser), so the
 * site's own image optimizer is not used.
 *
 * c_limit never upscales; q_auto lets Cloudinary choose the quality unless a
 * component asks for a specific one. Any other URL is returned unchanged.
 */
export default function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.startsWith(CLOUDINARY_ORIGIN) || !src.includes(UPLOAD_MARKER)) return src

  const transformation = ["f_auto", "c_limit", `w_${width}`, `q_${quality ?? "auto"}`].join(",")
  const index = src.indexOf(UPLOAD_MARKER) + UPLOAD_MARKER.length
  return `${src.slice(0, index)}${transformation}/${src.slice(index)}`
}
