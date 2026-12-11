import { beforeEach, describe, expect, it, vi } from "vitest"
import { HONEYPOT_FIELD, MIN_FILL_TIME_MS, STARTED_AT_FIELD, parseContactForm } from "@/lib/schemas/contact"
import { mapSearchUrl } from "@/lib/utils"

const send = vi.fn()
let deliveryConfigured = true
vi.mock("@/lib/contact-delivery", () => ({
  getContactDelivery: () => (deliveryConfigured ? { send } : null),
}))

const { sendContactMessage } = await import("@/actions/contact")

const NOW = 1_800_000_000_000

function form(fields: Record<string, string>): FormData {
  const data = new FormData()
  for (const [name, value] of Object.entries(fields)) data.set(name, value)
  return data
}

const valid = {
  name: "  Awa Ndongo ",
  email: "awa@example.org",
  organization: "",
  subject: "partnership",
  message: "Bonjour, nous souhaitons discuter d'un partenariat avec l'ADAF.",
}

describe("parseContactForm", () => {
  it("accepts a complete message and trims it", () => {
    const result = parseContactForm(form(valid), NOW)
    expect(result).toEqual({
      kind: "valid",
      message: { ...valid, name: "Awa Ndongo" },
    })
  })

  it("returns one error code per invalid field and keeps what was typed", () => {
    const result = parseContactForm(
      form({ name: "", email: "not-an-email", organization: "", subject: "lottery", message: "Too short" }),
      NOW,
    )
    expect(result).toEqual({
      kind: "invalid",
      fieldErrors: { name: "required", email: "invalid_email", subject: "invalid_subject", message: "too_short" },
      values: { name: "", email: "not-an-email", organization: "", subject: "lottery", message: "Too short" },
    })
  })

  it("treats missing fields as empty", () => {
    const result = parseContactForm(new FormData(), NOW)
    expect(result.kind).toBe("invalid")
    if (result.kind === "invalid") {
      expect(result.fieldErrors).toMatchObject({ name: "required", email: "required", message: "required" })
    }
  })

  it("rejects over-long text", () => {
    const result = parseContactForm(form({ ...valid, message: "x".repeat(5001) }), NOW)
    expect(result.kind === "invalid" && result.fieldErrors.message).toBe("too_long")
  })

  it("flags the honeypot and too-fast submissions as spam", () => {
    expect(parseContactForm(form({ ...valid, [HONEYPOT_FIELD]: "https://spam.example" }), NOW)).toEqual({ kind: "spam" })
    expect(parseContactForm(form({ ...valid, [STARTED_AT_FIELD]: String(NOW - 500) }), NOW)).toEqual({ kind: "spam" })
  })

  it("lets through people who took their time, or have no JavaScript (no start time)", () => {
    expect(parseContactForm(form({ ...valid, [STARTED_AT_FIELD]: String(NOW - MIN_FILL_TIME_MS) }), NOW).kind).toBe("valid")
    expect(parseContactForm(form({ ...valid, [STARTED_AT_FIELD]: "" }), NOW).kind).toBe("valid")
  })
})

describe("sendContactMessage", () => {
  beforeEach(() => {
    send.mockReset()
    deliveryConfigured = true
  })

  it("delivers a valid message with a checked locale", async () => {
    const state = await sendContactMessage({ status: "idle" }, form({ ...valid, locale: "xx" }))
    expect(state).toEqual({ status: "sent" })
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ name: "Awa Ndongo", locale: "en" }))
  })

  it("does not deliver invalid input", async () => {
    const state = await sendContactMessage({ status: "idle" }, form({ ...valid, email: "" }))
    expect(state).toMatchObject({ status: "invalid", fieldErrors: { email: "required" } })
    expect(send).not.toHaveBeenCalled()
  })

  it("answers spam like a success without delivering it", async () => {
    const state = await sendContactMessage({ status: "idle" }, form({ ...valid, [HONEYPOT_FIELD]: "x" }))
    expect(state).toEqual({ status: "sent" })
    expect(send).not.toHaveBeenCalled()
  })

  it("reports a failure, keeping the text, when delivery fails or is not configured", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    send.mockRejectedValueOnce(new Error("provider down"))
    expect(await sendContactMessage({ status: "idle" }, form(valid))).toMatchObject({
      status: "failed",
      values: { message: valid.message },
    })

    deliveryConfigured = false
    expect((await sendContactMessage({ status: "idle" }, form(valid))).status).toBe("failed")
  })
})

describe("mapSearchUrl", () => {
  it("drops the P.O. box and keeps the landmark", () => {
    const fr = new URL(mapSearchUrl("BP 11 646, Nouvelle route Bastos (en face de la Banque mondiale), Yaoundé, Cameroun"))
    expect(fr.searchParams.get("query")).toBe("Nouvelle route Bastos (en face de la Banque mondiale), Yaoundé, Cameroun")

    const en = new URL(mapSearchUrl("P.O. Box 11646, Nouvelle route Bastos, Yaoundé, Cameroon"))
    expect(en.searchParams.get("query")).toBe("Nouvelle route Bastos, Yaoundé, Cameroon")
  })
})
