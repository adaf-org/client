import { afterEach, describe, expect, it, vi } from "vitest"

vi.mock("server-only", () => ({}))
const sendMail = vi.fn()
const createTransport = vi.fn((options: unknown) => {
  void options
  return { sendMail }
})
vi.mock("nodemailer", () => ({ default: { createTransport } }))
const getGlobalPageData = vi.fn()
vi.mock("@/actions/api", () => ({ getGlobalPageData }))

const { contactEmail, getContactDelivery, isContactFormEnabled } = await import("@/lib/contact-delivery")

const message = {
  name: "Awa Mbarga",
  email: "awa@example.test",
  organization: "Coopérative de Mbalmayo",
  subject: "partnership" as const,
  message: "Bonjour, nous aimerions travailler avec l'ADAF sur un projet d'épargne.",
  locale: "fr" as const,
}

describe("contact e-mail", () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    sendMail.mockReset()
    createTransport.mockClear()
  })

  it("names the subject and sender, and keeps every field in the body", () => {
    const email = contactEmail(message)
    expect(email.subject).toBe("[Site ADAF] Partenariat – Awa Mbarga")
    for (const value of [message.name, message.email, message.organization, message.message]) {
      expect(email.text).toContain(value)
    }
  })

  it("keeps line breaks out of the subject header", () => {
    expect(contactEmail({ ...message, name: "Awa\r\nBcc: x@example.test" }).subject).not.toMatch(/[\r\n]/)
  })

  it("leaves the form off until the mailbox credentials are set", () => {
    vi.stubEnv("CONTACT_FORM_DELIVERY", "email")
    vi.stubEnv("SMTP_USER", "")
    vi.stubEnv("SMTP_PASS", "")
    vi.spyOn(console, "warn").mockImplementation(() => {})
    expect(isContactFormEnabled()).toBe(false)
  })

  it("sends to the contact e-mail the site displays, with the visitor as Reply-To", async () => {
    vi.stubEnv("CONTACT_FORM_DELIVERY", "email")
    vi.stubEnv("SMTP_USER", "site@adaf.example.test")
    vi.stubEnv("SMTP_PASS", "test-password")
    vi.stubEnv("CONTACT_FORM_TO", "other@adaf.example.test")
    getGlobalPageData.mockResolvedValue({ footer: { contact_email: "contact@adaf.example.test / info@adaf.example.test" } })
    await getContactDelivery()?.send(message)

    expect(createTransport).toHaveBeenCalledWith(
      expect.objectContaining({ host: "smtp.hostinger.com", port: 465, secure: true }),
    )
    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        from: { name: "Site ADAF", address: "site@adaf.example.test" },
        to: "contact@adaf.example.test",
        replyTo: { name: "Awa Mbarga", address: "awa@example.test" },
      }),
    )
  })

  it("falls back to CONTACT_FORM_TO, then the sending mailbox, when the CMS gives no e-mail", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {})
    vi.stubEnv("CONTACT_FORM_DELIVERY", "email")
    vi.stubEnv("SMTP_USER", "site@adaf.example.test")
    vi.stubEnv("SMTP_PASS", "test-password")
    vi.stubEnv("CONTACT_FORM_TO", "other@adaf.example.test")
    getGlobalPageData.mockRejectedValue(new Error("CMS down"))
    await getContactDelivery()?.send(message)
    expect(sendMail).toHaveBeenLastCalledWith(expect.objectContaining({ to: "other@adaf.example.test" }))

    vi.stubEnv("CONTACT_FORM_TO", "")
    getGlobalPageData.mockResolvedValue({ footer: { contact_email: "not an address" } })
    await getContactDelivery()?.send(message)
    expect(sendMail).toHaveBeenLastCalledWith(expect.objectContaining({ to: "site@adaf.example.test" }))
  })
})
