import type { ImageLoaderProps } from "next/image"

const CLOUDINARY_ORIGIN = "https://res.cloudinary.com/"
const UPLOAD_MARKER = "/image/upload/"
const LOCAL_PHOTO = /^\/images\/(.+)\.(?:jpe?g|png)$/i

/**
 * next/image loader (next.config.ts `images.loaderFile`); the site's own image
 * optimizer is not used.
 *
 * - CMS images: Cloudinary resizes and converts them on its CDN (f_auto picks
 *   AVIF/WebP per browser). c_limit never upscales; q_auto lets Cloudinary
 *   choose the quality unless a component asks for a specific one.
 * - The site's own photos (/images/…): WebP copies made at build time by
 *   scripts/optimize-images.mjs, one per width in lib/image-widths.json, the
 *   only widths next/image asks for.
 *
 * Any other URL is returned unchanged.
 */
export default function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  const local = LOCAL_PHOTO.exec(src)
  if (local) return `/images-opt/${local[1]}-${width}.webp`

  if (!src.startsWith(CLOUDINARY_ORIGIN) || !src.includes(UPLOAD_MARKER)) return src

  const transformation = ["f_auto", "c_limit", `w_${width}`, `q_${quality ?? "auto"}`].join(",")
  const index = src.indexOf(UPLOAD_MARKER) + UPLOAD_MARKER.length
  return `${src.slice(0, index)}${transformation}/${src.slice(index)}`
}
