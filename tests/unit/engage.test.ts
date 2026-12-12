import { describe, expect, it, vi } from "vitest"

vi.mock("server-only", () => ({}))

const { applicationEmail, engageEmail } = await import("@/lib/engage-mail")
const { CV_MAX_BYTES, cvFilename, cvProblem, parseApplicationForm } = await import("@/lib/schemas/application")
const { parseEngageForm } = await import("@/lib/schemas/engage")
const { deadlineEnd, formatDay, isOpen, jobPostingJsonLd, openOpportunities } = await import("@/lib/opportunities")
type Opportunity = import("@/lib/opportunities").Opportunity

const NOW = Date.parse("2027-01-10T12:00:00Z")
const MESSAGE = "Nous souhaitons soutenir une MUFFA dans la région de l'Ouest."

function form(fields: Record<string, string | File>) {
  const data = new FormData()
  for (const [name, value] of Object.entries(fields)) data.append(name, value)
  return data
}

const engageFields = {
  kind: "partnership",
  name: "Awa Mbarga",
  email: "awa@example.test",
  phone: "",
  organization: "Fondation Exemple",
  message: MESSAGE,
  started_at: String(NOW - 60_000),
}

describe("S'engager form", () => {
  it("accepts a complete partnership proposal", () => {
    const result = parseEngageForm(form(engageFields), NOW)
    expect(result.kind).toBe("valid")
  })

  it("requires an organisation for a partnership, not for volunteering", () => {
    const partnership = parseEngageForm(form({ ...engageFields, organization: "" }), NOW)
    expect(partnership).toMatchObject({ kind: "invalid", fieldErrors: { organization: "required" } })
    const volunteering = parseEngageForm(form({ ...engageFields, kind: "volunteering", organization: "" }), NOW)
    expect(volunteering.kind).toBe("valid")
  })

  it("rejects an unknown kind and a malformed phone number, keeping what was typed", () => {
    const result = parseEngageForm(form({ ...engageFields, kind: "donation", phone: "call me" }), NOW)
    expect(result).toMatchObject({
      kind: "invalid",
      fieldErrors: { kind: "invalid_choice", phone: "invalid_phone" },
      values: { name: "Awa Mbarga", phone: "call me" },
    })
    expect(parseEngageForm(form({ ...engageFields, phone: "+237 6 99 00 00 00" }), NOW).kind).toBe("valid")
  })

  it("treats a filled trap or an instant submission as spam", () => {
    expect(parseEngageForm(form({ ...engageFields, website: "x" }), NOW).kind).toBe("spam")
    expect(parseEngageForm(form({ ...engageFields, started_at: String(NOW - 500) }), NOW).kind).toBe("spam")
  })

  it("writes a French e-mail that answers the visitor", () => {
    const email = engageEmail({ ...engageFields, kind: "partnership", locale: "en" })
    expect(email.subject).toBe("[Site ADAF] Proposition de partenariat – Awa Mbarga")
    expect(email.replyTo).toEqual({ name: "Awa Mbarga", address: "awa@example.test" })
    expect(email.text).toContain("Organisation : Fondation Exemple")
    expect(email.text).toContain("page en anglais")
    expect(email.text).not.toContain("Téléphone")
  })
})

const pdf = (size: number, name = "cv.pdf", type = "application/pdf") => new File([new Uint8Array(size)], name, { type })

const applicationFields = {
  name: "Éloïse Ngo",
  email: "eloise@example.test",
  phone: "",
  message: "Je souhaite rejoindre l'équipe de l'ADAF pour ce stage.",
  consent: "on",
  started_at: String(NOW - 60_000),
}

describe("application form", () => {
  it("accepts a PDF CV and names it after the applicant, in plain ASCII", async () => {
    const result = await parseApplicationForm(form({ ...applicationFields, cv: pdf(1000) }), NOW)
    expect(result.kind).toBe("valid")
    if (result.kind !== "valid") return
    expect(result.message.cv.filename).toBe("CV - Eloise Ngo.pdf")
    expect(result.message.cv.content.length).toBe(1000)
    expect(result.message).not.toHaveProperty("consent")
  })

  it("requires the CV and the consent", async () => {
    const result = await parseApplicationForm(form({ ...applicationFields, consent: "" }), NOW)
    expect(result).toMatchObject({ kind: "invalid", fieldErrors: { cv: "file_required", consent: "consent_required" } })
  })

  it("refuses a CV over 4 MB or of another type", async () => {
    const big = await parseApplicationForm(form({ ...applicationFields, cv: pdf(CV_MAX_BYTES + 1) }), NOW)
    expect(big).toMatchObject({ fieldErrors: { cv: "file_too_large" } })
    const image = await parseApplicationForm(form({ ...applicationFields, cv: pdf(10, "cv.png", "image/png") }), NOW)
    expect(image).toMatchObject({ fieldErrors: { cv: "file_type" } })
    // Renaming does not pass: a declared type wins over the extension.
    const renamed = await parseApplicationForm(form({ ...applicationFields, cv: pdf(10, "cv.pdf", "image/png") }), NOW)
    expect(renamed).toMatchObject({ fieldErrors: { cv: "file_type" } })
  })

  it("checks a CV the same way in the browser, before sending", () => {
    expect(cvProblem(undefined)).toBe("file_required")
    expect(cvProblem(pdf(CV_MAX_BYTES + 1))).toBe("file_too_large")
    expect(cvProblem(pdf(10, "cv.png", "image/png"))).toBe("file_type")
    expect(cvProblem(pdf(CV_MAX_BYTES))).toBeNull()
  })

  it("falls back on the extension when the browser gives no type", async () => {
    const result = await parseApplicationForm(form({ ...applicationFields, cv: pdf(10, "CV.DOCX", "") }), NOW)
    expect(result.kind).toBe("valid")
    if (result.kind === "valid") expect(result.message.cv.filename).toBe("CV - Eloise Ngo.docx")
  })

  it("keeps odd characters out of the file name", () => {
    expect(cvFilename('a/b\\c"d\r\ne', "application/pdf")).toBe("CV - a b c d e.pdf")
    expect(cvFilename("", "application/msword")).toBe("CV - candidat.doc")
  })
})

const offer = (overrides: Partial<Opportunity> = {}): Opportunity => ({
  slug: "stage-communication",
  kind: "internship",
  title: { fr: "Stage en communication", en: "Communication internship" },
  location: { fr: "Yaoundé", en: "Yaoundé" },
  employmentType: "INTERN",
  summary: { fr: "Six mois au siège.", en: "Six months at the head office." },
  description: [{ fr: "Missions <b>variées</b>.", en: "Varied <b>tasks</b>." }],
  publishedOn: "2027-01-01",
  deadline: "2027-01-31",
  applyOnline: true,
  ...overrides,
})

describe("opportunities", () => {
  it("stay open until the end of the deadline day in Yaoundé (UTC+1)", () => {
    const item = offer()
    expect(deadlineEnd(item).toISOString()).toBe("2027-01-31T22:59:59.000Z")
    expect(isOpen(item, new Date("2027-01-31T22:59:59Z"))).toBe(true)
    expect(isOpen(item, new Date("2027-01-31T23:00:00Z"))).toBe(false)
  })

  it("write dates the French way, with 1er", () => {
    expect(formatDay("2026-11-01", "fr")).toBe("1er novembre 2026")
    expect(formatDay("2026-11-11", "fr")).toBe("11 novembre 2026")
    expect(formatDay("2026-11-01", "en")).toBe("1 November 2026")
  })

  it("list only open offers, the closest deadline first", () => {
    const list = [
      offer({ slug: "late", deadline: "2027-03-01" }),
      offer({ slug: "closed", deadline: "2027-01-05" }),
      offer({ slug: "soon", deadline: "2027-02-01" }),
    ]
    expect(openOpportunities(list, new Date(NOW)).map((item) => item.slug)).toEqual(["soon", "late"])
  })

  it("describe an open job for search engines, with the text escaped", () => {
    const data = jobPostingJsonLd(offer(), "en", {
      pageUrl: "https://example.test/en/get-involved/stage-communication",
      siteUrl: "https://example.test",
      now: new Date(NOW),
    })
    expect(data).toMatchObject({
      "@type": "JobPosting",
      title: "Communication internship",
      validThrough: "2027-01-31T23:59:59+01:00",
      employmentType: "INTERN",
      jobLocation: { address: { addressCountry: "CM" } },
    })
    expect(data?.description).toBe("<p>Varied &lt;b&gt;tasks&lt;/b&gt;.</p>")
  })

  it("give no job posting for a call or a closed offer", () => {
    const options = { pageUrl: "u", siteUrl: "s", now: new Date(NOW) }
    expect(jobPostingJsonLd(offer({ kind: "call" }), "fr", options)).toBeNull()
    expect(jobPostingJsonLd(offer({ deadline: "2027-01-05" }), "fr", options)).toBeNull()
  })

  it("e-mail an application with the CV attached", () => {
    const cv = { filename: "CV - Eloise Ngo.pdf", contentType: "application/pdf", content: Buffer.from("x") }
    const email = applicationEmail({ ...applicationFields, cv, locale: "fr" }, offer())
    expect(email.subject).toBe("[Site ADAF] Candidature – Stage en communication – Éloïse Ngo")
    expect(email.attachments).toEqual([cv])
    expect(email.replyTo.address).toBe("eloise@example.test")
  })
})
