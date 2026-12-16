/**
 * Faire un don: the ways to give to ADAF, shaped like the future Strapi
 * single type "client-donate" (editable by the Super Admin only).
 *
 * DONATE stays empty until ADAF sends its bank and Mobile Money details
 * (NEEDS C20). Until then the page exists only in development or with
 * DONATE_PREVIEW=1, filled with made-up details (DONATE_PREVIEW) and kept out
 * of search engines; on the hosted site it answers 404 and no menu, footer, sitemap or structured data
 * mentions it.
 *
 * These are payment details: a typo sends a donor's money elsewhere. Whoever
 * fills or changes them sets `lastVerifiedAt` to the day ADAF confirmed them,
 * and isDonateOpen() refuses any detail that does not have the right shape
 * (23-digit RIB, Cameroonian IBAN, BIC, +237 6… number).
 */

export type MobileMoneyOperator = "orange_money" | "mtn_momo"

export interface BankTransfer {
  kind: "bank"
  /** Account holder, as the bank knows it. */
  holder: string
  bank: string
  /** Relevé d'identité bancaire: bank, branch, account, key (5 + 5 + 11 + 2 digits). */
  rib: string
  /** For transfers from abroad. */
  iban?: string
  bic?: string
}

export interface MobileMoney {
  kind: "mobile_money"
  operator: MobileMoneyOperator
  /** Name the donor's phone shows before confirming. */
  holder: string
  /** Number to send to (+237 6…), when ADAF uses a personal-style account. */
  number?: string
  /** Merchant code, when ADAF has a merchant account. */
  merchantCode?: string
}

export type DonateMethod = BankTransfer | MobileMoney

export interface DonateContent {
  methods: DonateMethod[]
  /** Whether ADAF sends donors a receipt; null until ADAF says. */
  receipts: boolean | null
  /** Day ADAF last confirmed the details (YYYY-MM-DD); the page stays closed without it. */
  lastVerifiedAt: string | null
}

/** The live details: none received yet (NEEDS C20). */
export const DONATE: DonateContent = {
  methods: [],
  receipts: null,
  lastVerifiedAt: null,
}

/** Made-up details for building the page in development. Never shown in production. */
export const DONATE_PREVIEW: DonateContent = {
  methods: [
    {
      kind: "bank",
      holder: "Appropriate Development for Africa Foundation",
      bank: "Banque d'exemple",
      rib: "10000 00000 00000000000 00",
      iban: "CM21 1000 0000 0000 0000 0000 000",
      bic: "EXAMCMCX",
    },
    { kind: "mobile_money", operator: "orange_money", holder: "ADAF", number: "+237 690 00 00 00" },
    { kind: "mobile_money", operator: "mtn_momo", holder: "ADAF", merchantCode: "000000" },
  ],
  receipts: true,
  lastVerifiedAt: "2026-12-16",
}

/** Digits and letters only, upper case: the form to copy and to check. */
export const compact = (value: string) => value.replace(/[\s.-]/g, "").toUpperCase()

const RIB = /^\d{23}$/
// Cameroon: CM + 2 check digits + 23 digits (the RIB).
const IBAN = /^CM\d{25}$/
const BIC = /^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/
const PHONE = /^(\+?237)?6\d{8}$/
const MERCHANT = /^\d{4,10}$/
const DAY = /^\d{4}-\d{2}-\d{2}$/

/** Whether a method has every detail a donor needs, each in the right shape. */
export function isCompleteMethod(method: DonateMethod): boolean {
  if (!method.holder.trim()) return false
  if (method.kind === "bank") {
    return (
      Boolean(method.bank.trim()) &&
      RIB.test(compact(method.rib)) &&
      (method.iban === undefined || IBAN.test(compact(method.iban))) &&
      (method.bic === undefined || BIC.test(compact(method.bic)))
    )
  }
  const hasNumber = method.number !== undefined && PHONE.test(compact(method.number))
  const hasCode = method.merchantCode !== undefined && MERCHANT.test(compact(method.merchantCode))
  // At least one way to pay, and no malformed second one.
  return (
    (hasNumber || hasCode) &&
    (method.number === undefined || hasNumber) &&
    (method.merchantCode === undefined || hasCode)
  )
}

/** The page is public once ADAF has confirmed at least one way to give and every listed one is complete. */
export function isDonateOpen(content: DonateContent = DONATE): boolean {
  return (
    content.methods.length > 0 &&
    content.methods.every(isCompleteMethod) &&
    content.lastVerifiedAt !== null &&
    DAY.test(content.lastVerifiedAt)
  )
}

/**
 * Whether to show the made-up details: in development, or in a local
 * production build run with DONATE_PREVIEW=1 (for showing the page through a
 * tunnel). Never set DONATE_PREVIEW on the hosted site.
 */
const previewAllowed = () => process.env.NODE_ENV === "development" || process.env.DONATE_PREVIEW === "1"

/**
 * What the donate page shows: the live details once open, the made-up ones
 * (flagged as a preview, kept out of search engines) when previewAllowed(),
 * nothing otherwise (404).
 */
export function donatePageContent(
  content: DonateContent = DONATE,
  preview = previewAllowed(),
): { content: DonateContent; preview: boolean } | null {
  if (isDonateOpen(content)) return { content, preview: false }
  return preview ? { content: DONATE_PREVIEW, preview: true } : null
}
