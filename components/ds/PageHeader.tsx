import Image from "next/image"
import type { ReactNode } from "react"
import type { ImageAsset } from "@/types"
import { Breadcrumbs, type Crumb } from "./Breadcrumbs"
import { Container } from "./Container"
import { NdopBand } from "./NdopBand"

interface PageHeaderProps {
  title: ReactNode
  intro?: ReactNode
  breadcrumbs: Crumb[]
  breadcrumbsLabel: string
  /** Wide image under the title (optional). */
  image?: ImageAsset | null
}

/** Opening of every inner page: breadcrumbs, h1, introduction, optional wide image. */
export function PageHeader({ title, intro, breadcrumbs, breadcrumbsLabel, image }: Readonly<PageHeaderProps>) {
  return (
    <header className="bg-white">
      <Container className="pt-8 pb-12 md:pt-10 md:pb-16">
        <Breadcrumbs items={breadcrumbs} label={breadcrumbsLabel} />
        <h1 className="mt-8 max-w-4xl text-4xl leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-[42rem] text-lg text-muted-ink md:text-xl">{intro}</p>}
      </Container>
      {image?.url && (
        <Container>
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg md:aspect-[21/9]">
            <Image src={image.url} alt={image.alt ?? ""} fill priority sizes="(min-width: 1200px) 1200px, 100vw" className="object-cover" />
          </div>
        </Container>
      )}
      <NdopBand tone="heart" className={image?.url ? "mt-12 md:mt-16" : undefined} />
    </header>
  )
}
