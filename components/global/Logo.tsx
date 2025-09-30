import Image from "next/image"
import type { ImageAsset } from "@/types"
import { PLACEHOLDER_IMAGE } from "@/lib/contants"
import { LocalizedLink } from "@/components/global"

interface LogoProps {
  logo: ImageAsset
  className?: string
}

export function Logo({ logo, className = "" }: Readonly<LogoProps>) {
  return (
    <LocalizedLink href="/" className={`flex items-center ${className}`}>
      <Image
        src={logo.url ?? PLACEHOLDER_IMAGE}
        alt={logo.alt ?? "ADAF Logo"}
        width={120}
        height={40}
        className="h-10 w-auto"
        priority
      />
    </LocalizedLink>
  )
}
