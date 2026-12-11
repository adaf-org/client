import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Container } from "@/components/ds/Container"
import { HOME_PAGE_IDS } from "@/lib/contants"
import { FIELDS, type HomeImageSlot } from "@/lib/home-content"
import type { Locale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { cn } from "@/lib/utils"

interface FieldsOfActionProps {
  locale: Locale
  title: string
  intro: string
  projectsTitle: string
  projectsBody: string
  images: Partial<Record<HomeImageSlot, string | null>>
}

/**
 * Tile wall, in the manner of a start screen: each field is a photo tile beside
 * a flat colour tile carrying its name and text. On large screens the tiles sit
 * on a 6-column grid in fixed places (2×2 photos, 2×1 text and wide tiles); on
 * medium screens each field fills a row, photo and text swapping sides; on
 * phones they stack.
 *
 * Large-screen map (columns 1–6, rows 1–5):
 *   r1  [micro photo][micro text ][agri photo ]
 *   r2  [micro photo][agri text  ][agri photo ]
 *   r3  [edu text   ][edu photo  ][social photo]
 *   r4  [research ph][edu photo  ][social text]
 *   r5  [research ph][research tx][projects   ]
 */
const TILES = [
  {
    photo: "lg:col-start-1 lg:row-start-1 lg:row-span-2",
    text: "lg:col-start-3 lg:row-start-1",
    tone: "bg-brand text-white",
  },
  {
    photo: "lg:col-start-5 lg:row-start-1 lg:row-span-2",
    text: "lg:col-start-3 lg:row-start-2",
    tone: "bg-ink text-white",
    // the farmer stands at the right edge of the agriculture photo
    focus: "object-[80%_50%]",
  },
  {
    photo: "lg:col-start-3 lg:row-start-3 lg:row-span-2",
    text: "lg:col-start-1 lg:row-start-3",
    tone: "bg-brand-deep text-white",
  },
  {
    photo: "lg:col-start-5 lg:row-start-3",
    text: "lg:col-start-5 lg:row-start-4",
    tone: "bg-heart-ink text-white",
  },
  {
    photo: "lg:col-start-1 lg:row-start-4 lg:row-span-2",
    text: "lg:col-start-3 lg:row-start-5",
    tone: "bg-white text-ink",
  },
] as const

/**
 * ADAF's five fields of action (deck, slides 9–10). The fields are not a
 * sequence, so they carry no numbers.
 */
export function FieldsOfAction({
  locale,
  title,
  intro,
  projectsTitle,
  projectsBody,
  images,
}: Readonly<FieldsOfActionProps>) {
  return (
    <section
      id={HOME_PAGE_IDS.FOCUS_AREA}
      aria-labelledby="fields-title"
      className="scroll-mt-20 bg-mist py-16 md:py-24"
    >
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-12">
          <h2 id="fields-title" className="text-4xl leading-[1.05] tracking-[-0.02em] md:col-span-6 md:text-5xl">
            {title}
          </h2>
          <p className="text-lg text-muted-ink md:col-span-5 md:col-start-8">{typeset(intro)}</p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-2 md:mt-16 md:grid-flow-dense md:grid-cols-4 md:auto-rows-[minmax(12rem,auto)] lg:grid-cols-6">
          {FIELDS.map((field, index) => {
            const image = images[field.image]
            const tile = TILES[index % TILES.length]
            // On medium screens odd fields put their text on the left.
            const flip = index % 2 === 1
            return (
              <li key={field.id} id={`field-${field.id}`} className="contents">
                {image && (
                  <div
                    className={cn(
                      "relative aspect-[16/9] overflow-hidden bg-line md:col-span-2 md:aspect-auto",
                      flip && "md:col-start-3",
                      tile.photo,
                    )}
                  >
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                      className={cn("object-cover", "focus" in tile && tile.focus)}
                    />
                  </div>
                )}
                <div
                  className={cn(
                    "flex flex-col justify-between gap-6 p-6 md:col-span-2",
                    flip && "md:col-start-1",
                    image ? tile.text : "md:col-span-4 lg:col-span-2",
                    tile.tone,
                  )}
                >
                  <h3 className="text-2xl leading-tight tracking-[-0.01em] text-inherit">{field.title[locale]}</h3>
                  <p className="text-[0.95rem] leading-relaxed">{typeset(field.text[locale])}</p>
                </div>
              </li>
            )
          })}
          <li className="md:col-span-4 lg:col-span-2 lg:col-start-5 lg:row-start-5">
            <Link
              href={href(locale, "projects")}
              className="group flex h-full min-h-40 flex-col justify-between gap-6 bg-ink p-6 text-white transition-colors hover:bg-brand focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-heart-ink"
            >
              <ArrowUpRight
                aria-hidden="true"
                className="size-8 self-end transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
              <span>
                <span className="block text-2xl leading-tight font-bold group-hover:underline">{projectsTitle}</span>
                <span className="mt-2 block text-[0.95rem]">{typeset(projectsBody)}</span>
              </span>
            </Link>
          </li>
        </ul>
      </Container>
    </section>
  )
}
