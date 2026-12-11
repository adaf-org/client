import Image from "next/image"
import { Section } from "@/components/ds/Section"
import { WHY_PHOTOS } from "@/lib/about-images"
import { typeset } from "@/lib/typography"
import { cn } from "@/lib/utils"
import type { AboutData } from "@/types"

interface WhyChooseUsProps {
  why: AboutData["why_choose_us"]
}

/**
 * "Why choose us", laid out editorially: one row per reason, photo and text
 * alternating sides on wide screens, hairlines between rows. The reasons are
 * not a sequence, so they carry no numbers.
 */
export function WhyChooseUs({ why }: Readonly<WhyChooseUsProps>) {
  return (
    <Section id="why" tone="brand" title={typeset(why.title)} intro={typeset(why.description)}>
      <ul className="border-b border-white/20">
        {why.benefits.map((benefit, index) => {
          const photo = WHY_PHOTOS[index]
          const flipped = index % 2 === 1
          return (
            <li
              key={benefit.title}
              className="grid gap-8 border-t border-white/20 py-10 md:grid-cols-12 md:items-center md:gap-12 md:py-14"
            >
              {photo && (
                <div
                  className={cn(
                    "relative aspect-[4/3] overflow-hidden rounded-lg md:col-span-5",
                    flipped && "md:order-2 md:col-start-8",
                  )}
                >
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 500px, (min-width: 768px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div
                className={cn(
                  photo ? "md:col-span-6" : "md:col-span-8",
                  photo && !flipped && "md:col-start-7",
                  flipped && "md:order-1 md:col-start-1",
                )}
              >
                <h3 className="text-3xl leading-tight tracking-[-0.01em] md:text-4xl">{typeset(benefit.title)}</h3>
                {benefit.description && (
                  <p className="mt-4 max-w-xl text-lg leading-relaxed">{typeset(benefit.description)}</p>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
