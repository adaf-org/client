import { afterEach, describe, expect, it, vi } from "vitest"

vi.mock("server-only", () => ({}))
const sendMail = vi.fn()
const createTransport = vi.fn((options: unknown) => {
  void options
  return { sendMail }
})
vi.mock("nodemailer", () => ({ default: { createTransport } }))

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

  it("sends to ADAF's mailbox with the visitor as Reply-To", async () => {
    vi.stubEnv("CONTACT_FORM_DELIVERY", "email")
    vi.stubEnv("SMTP_USER", "contact@adaf.example.test")
    vi.stubEnv("SMTP_PASS", "test-password")
    await getContactDelivery()?.send(message)

    expect(createTransport).toHaveBeenCalledWith(
      expect.objectContaining({ host: "smtp.hostinger.com", port: 465, secure: true }),
    )
    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "contact@adaf.example.test",
        replyTo: { name: "Awa Mbarga", address: "awa@example.test" },
      }),
    )
  })
})
