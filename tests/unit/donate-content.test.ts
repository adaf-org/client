import { describe, expect, it, vi } from "vitest"
import {
  compact,
  DONATE,
  DONATE_PREVIEW,
  donatePageContent,
  isCompleteMethod,
  isDonateOpen,
  type DonateContent,
} from "@/lib/donate-content"

const bank = {
  kind: "bank" as const,
  holder: "Appropriate Development for Africa Foundation",
  bank: "Une banque",
  rib: "10005 00001 12345678901 23",
}
const open: DonateContent = { methods: [bank], receipts: null, lastVerifiedAt: "2027-01-10" }

describe("donate content", () => {
  it("stays closed until ADAF has sent and confirmed its details", () => {
    expect(isDonateOpen(DONATE)).toBe(false)
    expect(isDonateOpen({ ...open, lastVerifiedAt: null })).toBe(false)
    expect(isDonateOpen({ ...open, methods: [] })).toBe(false)
    expect(isDonateOpen(open)).toBe(true)
  })

  it("refuses payment details with the wrong shape", () => {
    expect(isCompleteMethod({ ...bank, rib: "10005 00001 1234567890 23" })).toBe(false) // 22 digits
    expect(isCompleteMethod({ ...bank, iban: "CM21 1000 5000 0112 3456 7890 123" })).toBe(true)
    expect(isCompleteMethod({ ...bank, iban: "FR76 3000 6000 0112 3456 7890 189" })).toBe(false)
    expect(isCompleteMethod({ ...bank, bic: "SGCMCMCX" })).toBe(true)
    expect(isCompleteMethod({ ...bank, bic: "SGCM" })).toBe(false)
    expect(isCompleteMethod({ ...bank, holder: " " })).toBe(false)

    const momo = { kind: "mobile_money" as const, operator: "orange_money" as const, holder: "ADAF" }
    expect(isCompleteMethod(momo)).toBe(false) // nowhere to send
    expect(isCompleteMethod({ ...momo, number: "+237 690 12 34 56" })).toBe(true)
    expect(isCompleteMethod({ ...momo, number: "690123456" })).toBe(true)
    expect(isCompleteMethod({ ...momo, number: "+237 222 20 07 67" })).toBe(false) // a landline
    expect(isCompleteMethod({ ...momo, merchantCode: "123456" })).toBe(true)
    expect(isCompleteMethod({ ...momo, merchantCode: "123456", number: "12" })).toBe(false)
    expect(isDonateOpen({ ...open, methods: [bank, momo] })).toBe(false)
  })

  it("copies details without their display spaces", () => {
    expect(compact("10005 00001 12345678901 23")).toBe("10005000011234567890123")
    expect(compact("cm21 1000-5000")).toBe("CM2110005000")
  })

  it("shows the made-up details in development only, flagged as a preview", () => {
    expect(isDonateOpen(DONATE_PREVIEW)).toBe(true) // the preview has the real shape
    expect(donatePageContent(DONATE, false)).toBeNull()
    expect(donatePageContent(DONATE, true)).toEqual({ content: DONATE_PREVIEW, preview: true })
    expect(donatePageContent(open, false)).toEqual({ content: open, preview: false })
    expect(donatePageContent(open, true)).toEqual({ content: open, preview: false })
  })

  it("turns the preview on in a production build only with DONATE_PREVIEW=1", () => {
    vi.stubEnv("NODE_ENV", "production")
    try {
      vi.stubEnv("DONATE_PREVIEW", "")
      expect(donatePageContent()).toBeNull()
      vi.stubEnv("DONATE_PREVIEW", "true")
      expect(donatePageContent()).toBeNull()
      vi.stubEnv("DONATE_PREVIEW", "1")
      expect(donatePageContent()).toEqual({ content: DONATE_PREVIEW, preview: true })
    } finally {
      vi.unstubAllEnvs()
    }
  })
})
