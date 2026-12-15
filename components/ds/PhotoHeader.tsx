import Image from "next/image"
import type { ReactNode } from "react"
import { Breadcrumbs, type Crumb } from "./Breadcrumbs"
import { Container } from "./Container"
import { NdopBand } from "./NdopBand"

interface PhotoHeaderProps {
  title: ReactNode
  intro?: ReactNode
  breadcrumbs: Crumb[]
  breadcrumbsLabel: string
  /** `position`: CSS object-position, to keep the subject in frame when the photo is cropped. */
  photo: { src: string; alt: string; position?: string }
  /** Under the introduction, still on the photo (e.g. links to the page's parts). */
  children?: ReactNode
}

/**
 * Opening of an inner page set on a photo: breadcrumbs, h1 and introduction
 * straight on the picture, with no overlay; a soft shadow keeps the text legible.
 */
export function PhotoHeader({ title, intro, breadcrumbs, breadcrumbsLabel, photo, children }: Readonly<PhotoHeaderProps>) {
  return (
    <header>
      <div className="relative isolate overflow-hidden bg-ink">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
          style={photo.position ? { objectPosition: photo.position } : undefined}
        />
        <Container className="surface-dark flex min-h-[26rem] flex-col justify-between gap-16 pt-8 pb-12 [text-shadow:0_1px_3px_rgb(0_0_0/0.8),0_2px_24px_rgb(0_0_0/0.6)] md:min-h-[32rem] md:pb-16">
          <Breadcrumbs tone="inverse" label={breadcrumbsLabel} items={breadcrumbs} />
          <div className="max-w-2xl">
            <h1 className="text-4xl leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">{title}</h1>
            {intro && <p className="mt-6 text-lg font-semibold text-white md:text-xl">{intro}</p>}
            {children}
          </div>
        </Container>
      </div>
      <NdopBand tone="heart" className="mt-12 md:mt-16" />
    </header>
  )
}
