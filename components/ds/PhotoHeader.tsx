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
  /**
   * "cover" (default): the text straight on the photo. "split": for a photo whose
   * subject is in the middle, where text would cover it: the photo fills the right
   * half on wide screens and sits under the text on smaller ones.
   */
  layout?: "cover" | "split"
}

/**
 * Opening of an inner page set on a photo: breadcrumbs, h1 and introduction
 * straight on the picture, with no overlay; a soft shadow keeps the text legible.
 */
export function PhotoHeader({
  title,
  intro,
  breadcrumbs,
  breadcrumbsLabel,
  photo,
  children,
  layout = "cover",
}: Readonly<PhotoHeaderProps>) {
  if (layout === "split") {
    return (
      <header>
        <div className="relative isolate overflow-hidden bg-brand-deep">
          {/* ADAF's dark red beside the photo; the title centred in the height the photo sets. */}
          <Container className="surface-dark flex flex-col gap-12 pt-8 pb-12 md:pb-16 lg:min-h-[30rem]">
            <Breadcrumbs tone="inverse" label={breadcrumbsLabel} items={breadcrumbs} />
            <div className="max-w-2xl lg:my-auto lg:w-1/2 lg:pr-12 xl:w-[42%]">
              <h1 className="text-4xl leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">{title}</h1>
              {intro && <p className="mt-6 text-lg font-semibold text-white md:text-xl">{intro}</p>}
              {children}
            </div>
          </Container>
          <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2 xl:w-[55%]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority
              sizes="(min-width: 1280px) 55vw, (min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={photo.position ? { objectPosition: photo.position } : undefined}
            />
          </div>
        </div>
        <NdopBand tone="heart" className="mt-12 md:mt-16" />
      </header>
    )
  }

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
