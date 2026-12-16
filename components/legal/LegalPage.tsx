import Link from "next/link"
import { Fragment } from "react"
import { Container, PageHeader } from "@/components/ds"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"
import {
  LEGAL,
  LEGAL_REVIEW,
  LEGAL_UI,
  isLegalDraft,
  publishedLegalKeys,
  type Block,
  type Inline,
  type LegalKey,
} from "@/lib/legal-content"
import { formatDay } from "@/lib/opportunities"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"

const linkClass = "font-semibold text-heart-ink underline underline-offset-4 hover:text-brand"

function Pending({ text, label }: Readonly<{ text: string; label: string }>) {
  return (
    <mark title={label} className="rounded-sm bg-amber-100 px-1 text-ink [box-decoration-break:clone]">
      {text}
    </mark>
  )
}

function Text({ parts, locale }: Readonly<{ parts: Inline[]; locale: Locale }>) {
  const ui = LEGAL_UI[locale]
  return parts.map((part, index) => {
    if (typeof part === "string") return <Fragment key={index}>{typeset(part)}</Fragment>
    if ("pending" in part) return <Pending key={index} text={part.pending} label={ui.pending} />
    if ("to" in part)
      return (
        <Link key={index} href={href(locale, part.to)} className={linkClass}>
          {part.text}
        </Link>
      )
    const external = part.href.startsWith("http")
    return (
      <a
        key={index}
        href={part.href}
        className={linkClass}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {part.text}
      </a>
    )
  })
}

function LegalBlock({ block, locale, label }: Readonly<{ block: Block; locale: Locale; label: string }>) {
  if ("p" in block)
    return (
      <p>
        <Text parts={block.p} locale={locale} />
      </p>
    )
  if ("list" in block)
    return (
      <ul>
        {block.list.map((item, index) => (
          <li key={index}>
            <Text parts={item} locale={locale} />
          </li>
        ))}
      </ul>
    )

  const { head, rows } = block.table
  return (
    // Wide tables scroll inside their box, never the page, on phones.
    <div className="not-prose my-6 overflow-x-auto rounded-sm border border-line" tabIndex={0} role="region" aria-label={label}>
      <table className="w-full border-collapse text-left text-base">
        {head && (
          <thead className="bg-mist">
            <tr>
              {head.map((label) => (
                <th key={label} scope="col" className="px-4 py-3 align-bottom font-semibold">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-line first:border-t-0">
              {row.map((cell, cellIndex) => {
                const Cell = !head && cellIndex === 0 ? "th" : "td"
                return (
                  <Cell
                    key={cellIndex}
                    {...(Cell === "th" && { scope: "row" })}
                    className={`min-w-40 px-4 py-3 align-top ${Cell === "th" ? "font-semibold" : ""}`}
                  >
                    <Text parts={cell} locale={locale} />
                  </Cell>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface LegalPageProps {
  docKey: LegalKey
  locale: Locale
  dict: Dictionary
}

/** One legal document: header, draft notice, last update, sections, links to the other published ones. */
export function LegalPage({ docKey, locale, dict }: Readonly<LegalPageProps>) {
  const doc = LEGAL[locale][docKey]
  const ui = LEGAL_UI[locale]
  const draft = isLegalDraft(docKey)
  const { updatedOn } = LEGAL_REVIEW[docKey]

  return (
    <>
      <PageHeader
        title={doc.title}
        intro={typeset(doc.description)}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: doc.title }]}
        breadcrumbsLabel={dict.a11y.breadcrumb}
      />

      <Container width="prose" className="pt-10 pb-20 md:pt-14">
        {draft && (
          <div role="note" className="mb-10 border-l-4 border-amber-400 bg-amber-50 px-5 py-4">
            <p className="font-semibold">{ui.draftTitle}</p>
            <p className="mt-1 text-muted-ink">{typeset(ui.draft)}</p>
          </div>
        )}

        <p className="text-muted-ink">
          {ui.updated}{" "}
          {updatedOn ? (
            <time dateTime={updatedOn}>{formatDay(updatedOn, locale)}</time>
          ) : (
            <Pending text={ui.updatedPending} label={ui.pending} />
          )}
        </p>
        {ui.translation && <p className="mt-2 text-muted-ink">{ui.translation}</p>}

        <div className="prose prose-lg mt-10 max-w-none text-ink prose-headings:text-ink prose-a:text-heart-ink prose-a:underline-offset-4 prose-strong:text-ink [--tw-prose-bullets:var(--heart)]">
          {doc.sections.map((section) => (
            <section key={section.heading} aria-labelledby={`${docKey}-${slugify(section.heading)}`}>
              <h2 id={`${docKey}-${slugify(section.heading)}`}>{typeset(section.heading)}</h2>
              {section.blocks.map((block, index) => (
                <LegalBlock key={index} block={block} locale={locale} label={section.heading} />
              ))}
            </section>
          ))}
        </div>

        <nav aria-label={ui.nav} className="mt-16 border-t border-line pt-8">
          <h2 className="text-lg font-semibold">{ui.nav}</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {publishedLegalKeys().filter((key) => key !== docKey).map((key) => (
              <li key={key}>
                <Link href={href(locale, key)} className={linkClass}>
                  {LEGAL[locale][key].title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </>
  )
}

function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}
