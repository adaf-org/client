"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"
import { ctaPhotoFor } from "@/lib/cta-photos"
import { routeKeyForSegment } from "@/lib/routes"

/** The call-to-action photo for the current page (see lib/cta-photos.ts). */
export function CTAPhoto() {
  const pathname = usePathname()
  const segment = pathname.split("/").filter(Boolean)[1]
  const photo = ctaPhotoFor(routeKeyForSegment(segment))

  return (
    <div className="relative hidden aspect-[4/3] overflow-hidden rounded-lg md:col-span-5 md:block saver:md:hidden">
      <Image src={photo.src} alt="" fill sizes="(min-width: 1200px) 480px, 40vw" className="object-cover" />
    </div>
  )
}
