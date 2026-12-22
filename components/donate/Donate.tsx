import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { Container } from "@/components/ds/Container"
import { PhotoHeader } from "@/components/ds/PhotoHeader"
import { Section } from "@/components/ds/Section"
import { Button } from "@/components/ui/button"
import type { Dictionary } from "@/lib/dictionaries"
import { compact, type BankTransfer, type DonateContent, type DonateMethod, type MobileMoney } from "@/lib/donate-content"
import { DONATE_AFTER_PHOTO, DONATE_HEADER_PHOTO } from "@/lib/donate-photos"
import type { Locale } from "@/lib/i18n"
import { href } from "@/lib/routes"
import { typeset } from "@/lib/typography"
import { cn } from "@/lib/utils"
import { CardChip, Guilloche } from "./CardArt"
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

/** Names and banks are copied as written; numbers and codes without their display spaces. */
const copiedForm = (field: FieldKey, value: string) =>
  field === "holder" || field === "bank" || field === "account_name" ? value : compact(value)

function Copy({
  labels,
  field,
  value,
  tone,
}: Readonly<{ labels: Labels; field: FieldKey; value: string; tone?: "light" | "dark" }>) {
  const name = labels.fields[field]
  return (
    <CopyValue
      value={copiedForm(field, value)}
      label={labels.copy.replace("{field}", name)}
      copiedLabel={labels.copied.replace("{field}", name)}
      buttonText={labels.copy_button}
      copiedText={labels.copied_button}
      tone={tone}
    />
  )
}

/** One detail: its name, the value as written on a bank document, and a copy button. */
function Detail({ labels, field, value }: Readonly<{ labels: Labels; field: FieldKey; value: string }>) {
  return (
    <div className="border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0">
      <dt className="text-sm font-semibold text-muted-ink">{labels.fields[field]}</dt>
      <dd className="mt-1 grid grid-cols-[1fr_auto] items-center gap-x-3">
        <span className="text-lg font-semibold tabular-nums text-ink break-words">{value}</span>
        <Copy labels={labels} field={field} value={value} />
      </dd>
    </div>
  )
}

/** Account numbers, set like the embossed number of a bank card: tabular figures, opened up. */
const numberClass = "font-semibold tabular-nums tracking-[0.06em] break-words"

/**
 * Each operator's colours and logo, which donors recognise from their phones. The logos sit
 * straight on the card, as the operators show them. Orange Money's mark is black and orange,
 * so its card is black, as in Orange's own branding, with the mark's version for dark
 * backgrounds (black parts white, the orange arrow kept); MTN's black mark sits on its
 * yellow. Logos from Wikimedia Commons (public domain as simple logos; still the operators'
 * trademarks, shown only to say the service can be used): "Logo Orange Money.svg" and
 * "MTN 2022 logo.svg" (MTN's brand mark; Commons has no MoMo-specific one). Width and
 * height keep each file's proportions.
 */
const OPERATORS: Record<
  MobileMoney["operator"],
  { band: string; label: string; copyTone: "light" | "dark"; logo: string; width: number; height: number; size: string }
> = {
  orange_money: {
    band: "bg-black text-white",
    // Orange's orange on black: 8.4:1.
    label: "text-[#ff7900]",
    copyTone: "dark",
    logo: "/images/donate/logos/orange-money.svg",
    width: 431,
    height: 115,
    size: "h-7 sm:h-9",
  },
  mtn_momo: {
    band: "bg-[#ffcc00] text-ink",
    label: "",
    copyTone: "light",
    logo: "/images/donate/logos/mtn.svg",
    width: 1280,
    height: 640,
    size: "h-9 sm:h-12",
  },
}

const tileClass =
  "overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgb(0_0_0/0.05),0_16px_40px_-16px_rgb(109_13_20/0.25)] ring-1 ring-line"

/** Bank transfer: a bank card face in ADAF red across the top, with the RIB on it, then the details for transfers from abroad. */
function BankCard({ method, labels, className }: Readonly<{ method: BankTransfer; labels: Labels; className?: string }>) {
  return (
    <li className={cn("flex flex-col self-start", tileClass, className)}>
      {/* Card face. Full width (phones, small tablets) it keeps a payment card's
          proportions, 85.6 × 54 mm (ISO/IEC 7810 ID-1), growing only if its content
          would not fit (320 px screens): no overflow clipping here, or it could not
          grow, so the pattern is rounded itself. The RIB stays on one line. */}
      <div className="@container relative isolate flex flex-col rounded-b-2xl bg-brand-deep px-5 pt-5 pb-5 text-white max-md:aspect-[85.6/54] sm:px-8 sm:pt-8 sm:pb-7">
        <Guilloche className="absolute inset-0 -z-10 size-full rounded-b-2xl text-[#e9c97a] opacity-30" />
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl text-white sm:text-2xl">{labels.bank_title}</h3>
          <CardChip className="h-8 w-11 shrink-0 sm:h-9 sm:w-12" />
        </div>
        <dl className="mt-auto pt-4 md:pt-14">
          <dt className="text-sm text-brand-200 sm:text-base">{labels.fields.rib}</dt>
          <dd className={cn(numberClass, "mt-1 text-[clamp(0.8rem,5.3cqi,1.65rem)] whitespace-nowrap")}>
            {method.rib}
          </dd>
          <dt className="sr-only">{labels.fields.bank}</dt>
          <dd className="mt-2 flex items-center justify-between gap-3 sm:mt-6">
            <span className="font-semibold text-brand-200 sm:text-lg">{method.bank}</span>
            <Copy labels={labels} field="rib" value={method.rib} tone="dark" />
          </dd>
        </dl>
      </div>
      <div className="flex flex-1 flex-col px-6 pt-6 pb-7 sm:px-8">
        <p className="text-muted-ink">{typeset(labels.bank_intro)}</p>
        <dl className="mt-5">
          <Detail labels={labels} field="holder" value={method.holder} />
          {method.iban && <Detail labels={labels} field="iban" value={method.iban} />}
          {method.bic && <Detail labels={labels} field="bic" value={method.bic} />}
        </dl>
      </div>
    </li>
  )
}

/** Mobile Money: the operator's colour, the number to send to set large, then the name to check before confirming. */
function MobileMoneyCard({ method, labels }: Readonly<{ method: MobileMoney; labels: Labels }>) {
  // The number donors send to; a merchant code takes its place when there is no number.
  const operator = OPERATORS[method.operator]
  const main = method.number
    ? ({ field: "number", value: method.number } as const)
    : ({ field: "merchant_code", value: method.merchantCode ?? "" } as const)
  return (
    <li className={cn("flex flex-col", tileClass)}>
      {/* Card face in the operator's colour, shaped like the bank card's: a payment
          card's proportions while full width, growing only if its content would not fit. */}
      <div
        className={cn(
          "@container relative flex flex-col rounded-b-2xl px-5 pt-5 pb-5 max-md:aspect-[85.6/54] sm:px-8 sm:pt-8 sm:pb-7",
          operator.band,
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg text-inherit min-[400px]:text-xl sm:text-2xl">{labels.operators[method.operator]}</h3>
          {/* The name is the heading beside it: the logo adds nothing for screen readers. */}
          <Image
            src={operator.logo}
            alt=""
            width={operator.width}
            height={operator.height}
            unoptimized
            className={cn("w-auto shrink-0", operator.size)}
          />
        </div>
        <dl className="mt-auto pt-3 md:pt-10">
          <dt className={cn("text-sm font-semibold sm:text-base", operator.label)}>{labels.fields[main.field]}</dt>
          <dd className={cn(numberClass, "mt-1 text-[clamp(1.1rem,7.4cqi,2rem)] whitespace-nowrap")}>{main.value}</dd>
          <dt className="sr-only">{labels.fields.account_name}</dt>
          <dd className="mt-2 flex items-center justify-between gap-3 sm:mt-5">
            <span className="font-semibold sm:text-lg">{method.holder}</span>
            <Copy labels={labels} field={main.field} value={main.value} tone={operator.copyTone} />
          </dd>
        </dl>
      </div>
      <div className="flex flex-1 flex-col px-6 pt-6 pb-7 sm:px-8">
        <div className="mb-6">
          <p className="text-muted-ink">{typeset(labels.mobile_intro)}</p>
          {main.field === "number" && method.merchantCode && (
            <dl className="mt-5">
              <Detail labels={labels} field="merchant_code" value={method.merchantCode} />
            </dl>
          )}
        </div>
        <p className="mt-auto border-t border-line pt-5">
          {fillIn(labels.holder_check, "name", <strong>{method.holder}</strong>)}
        </p>
      </div>
    </li>
  )
}

/** Rows the bank card spans on wide screens, one per Mobile Money card beside it, so they stack beside it. */
const BANK_SPAN: Record<number, string> = {
  1: "",
  2: "lg:row-span-2",
  3: "lg:row-span-3",
  4: "lg:row-span-4",
}

const methodKey = (method: DonateMethod) =>
  method.kind === "bank" ? `bank-${compact(method.rib)}` : `${method.operator}-${method.number ?? method.merchantCode}`

function MethodCard({ method, labels, className }: Readonly<{ method: DonateMethod; labels: Labels; className?: string }>) {
  return method.kind === "bank" ? (
    <BankCard method={method} labels={labels} className={className} />
  ) : (
    <MobileMoneyCard method={method} labels={labels} />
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
  // they stack beside it; it keeps its own height rather than stretching to theirs.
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
