import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { Container } from "@/components/ds/Container"
import { PhotoHeader } from "@/components/ds/PhotoHeader"
import { Section } from "@/components/ds/Section"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import { compact, type DonateContent, type DonateMethod } from "@/lib/donate-content"
import { DONATE_AFTER_PHOTO, DONATE_HEADER_PHOTO } from "@/lib/donate-photos"
import type { Locale } from "@/lib/i18n"
import { formatDay } from "@/lib/opportunities"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { cn } from "@/lib/utils"
import { CopyValue } from "./CopyValue"

type Labels = Dictionary["donate"]
type FieldKey = keyof Labels["fields"]

interface DonateProps {
  dict: Dictionary
  locale: Locale
  content: DonateContent
  /** ADAF's contact address and phone, from the CMS footer. */
  email?: string
  phone?: string
}

const cardClass =
  "rounded-xl bg-white p-7 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_40px_-12px_rgb(109_13_20/0.18)] ring-1 ring-line sm:p-8"

const linkClass =
  "font-semibold text-heart-ink underline decoration-current underline-offset-4 transition-colors hover:text-brand"

/** Puts `node` where `{token}` stands in a dictionary sentence. */
function fillIn(text: string, token: string, node: ReactNode): ReactNode {
  const [before, after = ""] = typeset(text).split(`{${token}}`)
  return (
    <>
      {before}
      {node}
      {after}
    </>
  )
}

/** One detail: its name, the value as written on a bank document, and a copy button. */
function Detail({ labels, field, value }: Readonly<{ labels: Labels; field: FieldKey; value: string }>) {
  const name = labels.fields[field]
  return (
    <div className="border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0">
      <dt className="text-sm font-semibold text-muted-ink">{name}</dt>
      <dd className="mt-1 grid grid-cols-[1fr_auto] items-center gap-x-3">
        <span className="text-lg font-semibold tabular-nums text-ink break-words">{value}</span>
        <CopyValue
          value={field === "holder" || field === "bank" || field === "account_name" ? value : compact(value)}
          label={labels.copy.replace("{field}", name)}
          copiedLabel={labels.copied.replace("{field}", name)}
        />
      </dd>
    </div>
  )
}

/** Rows the bank card spans on wide screens: one per Mobile Money card beside it. */
const BANK_SPAN: Record<number, string> = {
  1: "",
  2: "lg:row-span-2",
  3: "lg:row-span-3",
  4: "lg:row-span-4",
}

const methodKey = (method: DonateMethod) =>
  method.kind === "bank" ? `bank-${compact(method.rib)}` : `${method.operator}-${method.number ?? method.merchantCode}`

function MethodCard({ method, labels, className }: Readonly<{ method: DonateMethod; labels: Labels; className?: string }>) {
  const title = method.kind === "bank" ? labels.bank_title : labels.operators[method.operator]
  const intro = method.kind === "bank" ? labels.bank_intro : labels.mobile_intro

  return (
    <li
      className={cn(
        "flex flex-col",
        cardClass,
        className,
      )}
    >
      <h3 className="text-2xl">{title}</h3>
      <p className="mt-2 text-muted-ink">{typeset(intro)}</p>
      <dl className="mt-6 mb-6">
        {method.kind === "bank" ? (
          <>
            <Detail labels={labels} field="holder" value={method.holder} />
            <Detail labels={labels} field="bank" value={method.bank} />
            <Detail labels={labels} field="rib" value={method.rib} />
            {method.iban && <Detail labels={labels} field="iban" value={method.iban} />}
            {method.bic && <Detail labels={labels} field="bic" value={method.bic} />}
          </>
        ) : (
          <>
            {method.number && <Detail labels={labels} field="number" value={method.number} />}
            {method.merchantCode && <Detail labels={labels} field="merchant_code" value={method.merchantCode} />}
            <Detail labels={labels} field="account_name" value={method.holder} />
          </>
        )}
      </dl>
      {method.kind === "mobile_money" && (
        <p className="mt-auto border-t border-line pt-5">
          {fillIn(labels.holder_check, "name", <strong>{method.holder}</strong>)}
        </p>
      )}
    </li>
  )
}

/**
 * Faire un don: the confirmed ways to give (bank transfer, Mobile Money),
 * each detail with a copy button, what to do after giving, how to avoid
 * scams, and the other ways to help. Online payment comes later (NEEDS B4).
 */
export function Donate({ dict, locale, content, email, phone }: Readonly<DonateProps>) {
  const labels = dict.donate
  const banks = content.methods.filter((method) => method.kind === "bank")
  const mobiles = content.methods.filter((method) => method.kind === "mobile_money")
  // One bank account beside the Mobile Money cards: the bank card spans their rows, so
  // the stacked cards together are exactly as tall as it is (grid rows share the height).
  const bankSpan = banks.length === 1 ? (BANK_SPAN[mobiles.length] ?? "") : ""
  const mail = email && (
    <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
      {email}
    </a>
  )

  return (
    <>
      <PhotoHeader
        title={labels.title}
        intro={typeset(labels.intro)}
        photo={{
          src: DONATE_HEADER_PHOTO.src,
          alt: DONATE_HEADER_PHOTO.alt[locale],
          position: DONATE_HEADER_PHOTO.position,
        }}
        breadcrumbs={[{ label: dict.navigation.home, href: href(locale, "home") }, { label: dict.navigation.donate }]}
        breadcrumbsLabel={dict.a11y.breadcrumb}
        layout="split"
      />

      <Section id="methods" title={labels.methods_title} intro={typeset(labels.methods_intro)}>
        {/* Bank transfer on the left, Mobile Money stacked on the right; one under the other on phones. */}
        <ul className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {[...banks, ...mobiles].map((method) => (
            <MethodCard
              key={methodKey(method)}
              method={method}
              labels={labels}
              className={method.kind === "bank" ? bankSpan : undefined}
            />
          ))}
        </ul>
        {content.lastVerifiedAt && (
          <p className="mt-8 text-muted-ink">
            {fillIn(
              labels.verified,
              "date",
              <time dateTime={content.lastVerifiedAt}>{formatDay(content.lastVerifiedAt, locale)}</time>,
            )}
          </p>
        )}
      </Section>

      {/* On a photo: the title straight on it (no overlay), the text on white cards so it stays easy to read. */}
      <section id="after" aria-labelledby="after-title" className="relative isolate overflow-hidden bg-brand-deep py-16 md:py-24">
        <Image
          src={DONATE_AFTER_PHOTO.src}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover"
          style={{ objectPosition: DONATE_AFTER_PHOTO.position }}
        />
        <Container>
          <h2
            id="after-title"
            className="mb-10 text-3xl text-white md:text-4xl [text-shadow:0_1px_3px_rgb(0_0_0/0.8),0_2px_24px_rgb(0_0_0/0.6)] md:mb-14"
          >
            {labels.after_title}
          </h2>
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            {mail && (
              <div className={cardClass}>
                <h3 className="text-2xl">{content.receipts ? labels.receipt_title : labels.notify_title}</h3>
                <p className="mt-4 text-lg">{fillIn(content.receipts ? labels.receipt : labels.notify, "email", mail)}</p>
              </div>
            )}
            <div className={cardClass}>
              <h3 className="text-2xl">{labels.safety_title}</h3>
              <ul className="mt-4 space-y-3 text-lg">
                {labels.safety.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-heart" />
                    <span>{typeset(item)}</span>
                  </li>
                ))}
              </ul>
              {phone && (
                <p className="mt-4 text-lg">
                  {fillIn(
                    labels.safety_call,
                    "phone",
                    <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={`${linkClass} whitespace-nowrap`}>
                      {phone}
                    </a>,
                  )}
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>

      <Section id="other" title={labels.other_title}>
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[42rem] text-lg">{typeset(labels.other)}</p>
          <Button asChild variant="outline">
            <Link href={href(locale, "engage")}>{labels.other_action}</Link>
          </Button>
        </div>
      </Section>
    </>
  )
}
