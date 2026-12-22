import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Container } from "@/components/ds/Container"
import { HOME_PAGE_IDS } from "@/lib/contants"
import { FIELDS, type HomeImageSlot } from "@/lib/home-content"
import type { Locale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { cn } from "@/lib/utils"
import { LivePhoto, LiveText, LiveTilesProvider, Tile } from "./LiveTiles"

interface FieldsOfActionProps {
  locale: Locale
  title: string
  intro: string
  projectsTitle: string
  projectsBody: string
  tileLabels: { pause: string; play: string }
  images: Partial<Record<HomeImageSlot, string | null>>
}

/**
 * Tile wall, in the manner of a start screen: each field is a photo tile beside
 * a flat colour tile carrying its name and text, in tiles of mixed sizes.
 *
 * Large screens, 6-column grid (columns 1–6, rows 1–5):
 *   r1  [micro photo][micro text ][agri photo ]
 *   r2  [micro photo][agri text  ][agri photo ]
 *   r3  [edu text   ][edu photo  ][social photo]
 *   r4  [research ph][edu photo  ][social text]
 *   r5  [research ph][research tx][projects   ]
 *
 * Medium screens: each field fills a row, photo and text swapping sides.
 *
 * Phones, 2 columns, no repeating pattern: big, tall, small and wide tiles,
 * photos and text on either side.
 *   r1  [micro photo, big          ]
 *   r2  [micro photo, big          ]
 *   r3  [micro text ][agri photo   ]   half-width text tile: name and facts
 *   r4  [agri text  ][agri photo   ]
 *   r5  [edu text, wide            ]   wide text tile: name, text and facts
 *   r6  [edu photo  ][social photo ]
 *   r7  [social text][social photo ]
 *   r8  [research photo, wide      ]
 *   r9  [research tx][projects     ]
 * Rows grow with their text, so it always fits its tile. The phone places only
 * hold with the photos (`photos:` variant): under data saver, phones drop the
 * photos and the text tiles stack at full width.
 */
const TILES = [
  {
    photo: "lg:col-start-1 lg:row-start-1 lg:row-span-2",
    text: "lg:col-start-3 lg:row-start-1",
    phonePhoto: "photos:max-md:col-span-2 photos:max-md:row-start-1 photos:max-md:row-span-2",
    phoneText: "photos:max-md:col-span-1 photos:max-md:col-start-1 photos:max-md:row-start-3",
    short: true,
    tone: "bg-brand text-white",
  },
  {
    photo: "lg:col-start-5 lg:row-start-1 lg:row-span-2",
    text: "lg:col-start-3 lg:row-start-2",
    phonePhoto: "photos:max-md:col-start-2 photos:max-md:row-start-3 photos:max-md:row-span-2",
    phoneText: "photos:max-md:col-span-1 photos:max-md:col-start-1 photos:max-md:row-start-4",
    short: true,
    tone: "bg-ink text-white",
    // the farmer stands at the right edge of the agriculture photo
    focus: "object-[80%_50%]",
  },
  {
    photo: "lg:col-start-3 lg:row-start-3 lg:row-span-2",
    text: "lg:col-start-1 lg:row-start-3",
    phonePhoto: "photos:max-md:col-start-1 photos:max-md:row-start-6",
    phoneText: "photos:max-md:row-start-5",
    short: false,
    tone: "bg-brand-deep text-white",
  },
  {
    photo: "lg:col-start-5 lg:row-start-3",
    text: "lg:col-start-5 lg:row-start-4",
    phonePhoto: "photos:max-md:col-start-2 photos:max-md:row-start-6 photos:max-md:row-span-2",
    phoneText: "photos:max-md:col-span-1 photos:max-md:col-start-1 photos:max-md:row-start-7",
    short: true,
    tone: "bg-heart-ink text-white",
  },
  {
    photo: "lg:col-start-1 lg:row-start-4 lg:row-span-2",
    text: "lg:col-start-3 lg:row-start-5",
    phonePhoto: "photos:max-md:col-span-2 photos:max-md:row-start-8",
    phoneText: "photos:max-md:col-span-1 photos:max-md:col-start-1 photos:max-md:row-start-9",
    short: true,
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
  tileLabels,
  images,
}: Readonly<FieldsOfActionProps>) {
  return (
    // overflow-x-clip: tiles slide in from the right (LiveTiles' Tile); until they do,
    // they must not widen the page and let phones scroll sideways.
    <section
      id={HOME_PAGE_IDS.FOCUS_AREA}
      aria-labelledby="fields-title"
      className="scroll-mt-20 overflow-x-clip bg-mist py-16 md:py-24"
    >
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-12">
          <h2 id="fields-title" className="text-4xl leading-[1.05] tracking-[-0.02em] md:col-span-6 md:text-5xl">
            {title}
          </h2>
          <p className="text-lg text-muted-ink md:col-span-5 md:col-start-8">{typeset(intro)}</p>
        </div>

        {/* Live tiles (components/home/LiveTiles.tsx): each photo tile slides through the
            field's photos, each text tile through its lines, each at its own pace. */}
        <LiveTilesProvider labels={tileLabels} className="mt-10 md:mt-14">
          <ul className="grid grid-flow-dense auto-rows-[minmax(9rem,auto)] grid-cols-2 gap-2 md:grid-cols-4 md:auto-rows-[minmax(12rem,auto)] lg:grid-cols-6">
            {FIELDS.map((field, index) => {
              const image = images[field.image]
              const photos = [...(image ? [image] : []), ...field.morePhotos]
              const tile = TILES[index % TILES.length]
              // On medium screens odd fields put their text on the left;
              // grid-flow-dense lets it move up into the free cell.
              const flip = index % 2 === 1
              const paragraph = (
                <p key="text" className="text-[0.95rem] leading-relaxed">
                  {typeset(field.text[locale])}
                </p>
              )
              const facts = field.facts[locale].map((fact) => (
                <p key={fact} className="self-end text-lg leading-snug font-semibold md:text-xl">
                  {typeset(fact)}
                </p>
              ))
              const srText = (
                <>
                  <p>{typeset(field.text[locale])}</p>
                  <ul>
                    {field.facts[locale].map((fact) => (
                      <li key={fact}>{typeset(fact)}</li>
                    ))}
                  </ul>
                </>
              )
              const timing = { interval: 5600 + index * 650, delay: 3000 + index * 1100 }
              return (
                <li key={field.id} id={`field-${field.id}`} className="contents">
                  {photos.length > 0 && (
                    <Tile
                      order={index * 2}
                      className={cn(
                        // Data saver: phones drop the photo; wider grids keep its place.
                        "relative overflow-hidden bg-line saver:max-md:hidden md:col-span-2",
                        flip && "md:col-start-3",
                        tile.phonePhoto,
                        tile.photo,
                      )}
                    >
                      <LivePhoto
                        photos={photos}
                        interval={4200 + index * 700}
                        delay={800 + index * 900}
                        sizes="(min-width: 1024px) 380px, 50vw"
                        focus={"focus" in tile ? tile.focus : undefined}
                      />
                    </Tile>
                  )}
                  <Tile
                    order={index * 2 + 1}
                    className={cn(
                      "col-span-2 flex flex-col justify-between gap-4 p-5 break-words sm:p-6 md:col-span-2 md:gap-6",
                      flip && "md:col-start-1",
                      photos.length > 0 ? [tile.phoneText, tile.text] : "md:col-span-4 lg:col-span-2",
                      tile.tone,
                    )}
                  >
                    <h3 className="text-xl leading-tight tracking-[-0.01em] text-inherit md:text-2xl">
                      {field.title[locale]}
                    </h3>
                    {photos.length > 0 && tile.short ? (
                      <>
                        {/* Half-width phone tile: the facts only (the text would not fit);
                            screen readers still get everything. */}
                        <LiveText {...timing} faces={facts} srText={srText} className="hidden photos:max-md:block" />
                        <LiveText {...timing} faces={[paragraph, ...facts]} srText={srText} className="photos:max-md:hidden" />
                      </>
                    ) : (
                      <LiveText {...timing} faces={[paragraph, ...facts]} srText={srText} />
                    )}
                  </Tile>
                </li>
              )
            })}
            <li className="col-span-2 photos:max-md:col-span-1 photos:max-md:col-start-2 photos:max-md:row-start-9 md:col-span-4 lg:col-span-2 lg:col-start-5 lg:row-start-5">
              <Tile order={10} className="h-full">
                <Link
                  href={href(locale, "projects")}
                  className="group flex h-full min-h-36 flex-col justify-between gap-4 bg-ink p-5 break-words text-white sm:p-6 md:gap-6 transition-[background-color,scale] hover:bg-brand focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-heart-ink active:scale-[0.97] motion-reduce:transition-none"
                >
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-8 self-end transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                  <span>
                    <span className="block text-xl leading-tight font-bold group-hover:underline md:text-2xl">{projectsTitle}</span>
                    <span className="mt-2 block text-[0.95rem]">{typeset(projectsBody)}</span>
                  </span>
                </Link>
              </Tile>
            </li>
          </ul>
        </LiveTilesProvider>
      </Container>
    </section>
  )
}
