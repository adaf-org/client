import Image from "next/image"
import type { ReactNode } from "react"
import type { ImageAsset } from "@/types"
import { cn } from "@/lib/utils"

interface MediaTextProps {
  image?: ImageAsset | null
  /** Put the image on the left on wide screens. */
  imageFirst?: boolean
  children: ReactNode
  className?: string
}

/** Text beside a photo (stacked on mobile, text first). */
export function MediaText({ image, imageFirst, children, className }: Readonly<MediaTextProps>) {
  return (
    <div className={cn("grid items-center gap-10 md:grid-cols-12 md:gap-14", className)}>
      <div className={cn("md:col-span-7", imageFirst && "md:order-2")}>{children}</div>
      {image?.url && (
        <div className={cn("relative aspect-[4/3] overflow-hidden rounded-lg md:col-span-5", imageFirst && "md:order-1")}>
          <Image src={image.url} alt={image.alt ?? ""} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </div>
      )}
    </div>
  )
}
