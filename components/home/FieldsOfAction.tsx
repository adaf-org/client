import Image from "next/image"
import { Container } from "@/components/ds/Container"
import { HOME_PAGE_IDS } from "@/lib/contants"
import { FIELDS, type HomeImageSlot } from "@/lib/home-content"
import type { Locale } from "@/lib/i18n"
import { typeset } from "@/lib/typography"
import { cn } from "@/lib/utils"

interface FieldsOfActionProps {
  locale: Locale
  title: string
  intro: string
  images: Partial<Record<HomeImageSlot, string | null>>
}

/**
 * Wide-screen composition of each row, in field order: the photo and the text
 * change side, width and proportion from one row to the next, like a magazine
 * spread. `large` sets the title bigger where the text has the room.
 */
const ROWS = [
  // large landscape photo, narrow text on the right
  { image: "md:col-span-7 md:aspect-[4/3]", text: "md:col-span-4 md:col-start-9", large: false, sizes: "58vw" },
  // wide text on the left, tall portrait photo on the right
  {
    image: "md:order-2 md:col-span-5 md:col-start-8 md:aspect-[4/5]",
    text: "md:order-1 md:col-span-6 md:row-start-1 md:col-start-1",
    large: true,
    sizes: "42vw",
    // the farmer stands at the right edge of the agriculture photo
    focus: "md:object-[80%_50%]",
  },
  // panoramic photo, short column of text
  { image: "md:col-span-8 md:aspect-[16/9]", text: "md:col-span-3 md:col-start-10", large: false, sizes: "66vw" },
  // text on the left, medium photo on the right
  {
    image: "md:order-2 md:col-span-6 md:col-start-7 md:aspect-[3/2]",
    text: "md:order-1 md:col-span-5 md:row-start-1 md:col-start-1",
    large: true,
    sizes: "50vw",
  },
  // small square photo, broad text
  { image: "md:col-span-4 md:aspect-square", text: "md:col-span-7 md:col-start-6", large: true, sizes: "33vw" },
] as const

/**
 * ADAF's five fields of action (deck, slides 9–10), laid out editorially. The
 * fields are not a sequence, so they carry no numbers.
 */
export function FieldsOfAction({ locale, title, intro, images }: Readonly<FieldsOfActionProps>) {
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

        <ul className="mt-12 border-b border-line md:mt-16">
          {FIELDS.map((field, index) => {
            const image = images[field.image]
            const row = ROWS[index % ROWS.length]
            return (
              <li
                key={field.id}
                id={`field-${field.id}`}
                className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:items-center md:gap-12 md:py-16"
              >
                {image && (
                  <div className={cn("relative aspect-[4/3] overflow-hidden rounded-lg bg-line", row.image)}>
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes={`(min-width: 768px) ${row.sizes}, 100vw`}
                      className={cn("object-cover", "focus" in row && row.focus)}
                    />
                  </div>
                )}
                <div className={image ? row.text : "md:col-span-8"}>
                  <h3
                    className={cn(
                      "leading-tight tracking-[-0.01em]",
                      row.large ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl",
                    )}
                  >
                    {field.title[locale]}
                  </h3>
                  <p className={cn("mt-4 leading-relaxed", row.large ? "text-lg md:text-xl" : "text-lg")}>
                    {typeset(field.text[locale])}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
