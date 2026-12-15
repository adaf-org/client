import { describe, expect, it, vi } from "vitest"

vi.mock("server-only", () => ({}))

const { applicationEmail, documentLabel, engageEmail } = await import("@/lib/engage-mail")
const { parseApplicationForm } = await import("@/lib/schemas/application")
const { parseEngageForm } = await import("@/lib/schemas/engage")
const { FILES_MAX_BYTES, attachmentName, filesProblems, formatSize, readDocuments } = await import("@/lib/schemas/files")
const { DEFAULT_DOCUMENTS, deadlineEnd, documentsFor, formatDay, isOpen, jobPostingJsonLd, openOpportunities } =
  await import("@/lib/opportunities")
type Opportunity = import("@/lib/opportunities").Opportunity

const NOW = Date.parse("2027-01-10T12:00:00Z")
const MESSAGE = "Nous souhaitons soutenir une MUFFA dans la région de l'Ouest."

function form(fields: Record<string, string | string[] | File>) {
  const data = new FormData()
  for (const [name, value] of Object.entries(fields)) {
    for (const item of Array.isArray(value) ? value : [value]) data.append(name, item)
  }
  return data
}

const pdf = (size: number, name = "doc.pdf", type = "application/pdf") => new File([new Uint8Array(size)], name, { type })

const shared = {
  name: "Awa Mbarga",
  email: "awa@example.test",
  phone: "",
  city: "Bafoussam, Cameroun",
  message: MESSAGE,
  started_at: String(NOW - 60_000),
}
const partnership = {
  ...shared,
  kind: "partnership",
  organization: "Fondation Exemple",
  org_type: "donor",
  role: "",
  org_website: "",
  contribution: ["funding", "expertise"],
}
const volunteering = {
  ...shared,
  kind: "volunteering",
  skills: ["finance", "digital"],
  availability: "days_week",
  mode: "remote",
}

describe("S'engager form", () => {
  it("accepts a complete partnership proposal, with its choices as a list", () => {
    const result = parseEngageForm(form(partnership), NOW)
    expect(result).toMatchObject({
      kind: "valid",
      message: { kind: "partnership", org_type: "donor", contribution: ["funding", "expertise"] },
    })
  })

  it("checks only the chosen kind's own fields", () => {
    // A partnership needs no skills; a volunteer needs no organisation.
    expect(parseEngageForm(form(partnership), NOW).kind).toBe("valid")
    expect(parseEngageForm(form({ ...volunteering, organization: "" }), NOW).kind).toBe("valid")
    const result = parseEngageForm(form({ ...partnership, organization: "", org_type: "" }), NOW)
    expect(result).toMatchObject({ kind: "invalid", fieldErrors: { organization: "required", org_type: "invalid_choice" } })
  })

  it("asks a volunteer for at least one area, the time and the place", () => {
    const result = parseEngageForm(form({ ...volunteering, skills: [], availability: "", mode: "" }), NOW)
    expect(result).toMatchObject({
      kind: "invalid",
      fieldErrors: { skills: "choose_one", availability: "invalid_choice", mode: "invalid_choice" },
    })
    const forged = parseEngageForm(form({ ...volunteering, skills: ["finance", "hacking"] }), NOW)
    expect(forged).toMatchObject({ fieldErrors: { skills: "invalid_choice" } })
  })

  it("without a kind, reports the kind and the shared fields only", () => {
    const result = parseEngageForm(form({ ...shared, kind: "donation", city: "" }), NOW)
    expect(result).toMatchObject({ kind: "invalid", fieldErrors: { kind: "invalid_choice", city: "required" } })
    if (result.kind === "invalid") expect(result.fieldErrors).not.toHaveProperty("organization")
  })

  it("rejects a malformed phone or website, keeping what was typed", () => {
    const result = parseEngageForm(form({ ...partnership, phone: "call me", org_website: "not a site" }), NOW)
    expect(result).toMatchObject({
      kind: "invalid",
      fieldErrors: { phone: "invalid_phone", org_website: "invalid_url" },
      values: { name: "Awa Mbarga", phone: "call me", contribution: "funding,expertise" },
    })
    const fixed = parseEngageForm(form({ ...partnership, phone: "+237 6 99 00 00 00", org_website: "exemple.org" }), NOW)
    expect(fixed).toMatchObject({ kind: "valid", message: { org_website: "https://exemple.org" } })
  })

  it("treats a filled trap or an instant submission as spam", () => {
    // "website" is the trap: the organisation's own site is "org_website".
    expect(parseEngageForm(form({ ...partnership, website: "x" }), NOW).kind).toBe("spam")
    expect(parseEngageForm(form({ ...partnership, started_at: String(NOW - 500) }), NOW).kind).toBe("spam")
  })

  it("writes a French e-mail, with the French names of the choices", () => {
    const parsed = parseEngageForm(form(partnership), NOW)
    if (parsed.kind !== "valid") throw new Error("expected a valid proposal")
    const email = engageEmail({ ...parsed.message, locale: "en", attachments: [] })
    expect(email.subject).toBe("[Site ADAF] Proposition de partenariat – Fondation Exemple (Awa Mbarga)")
    expect(email.replyTo).toEqual({ name: "Awa Mbarga", address: "awa@example.test" })
    expect(email.text).toContain("Organisation : Fondation Exemple (Bailleur de fonds ou fondation)")
    expect(email.text).toContain("Contribution envisagée : Financer un projet, Apporter une expertise")
    expect(email.text).toContain("page en anglais")
    expect(email.text).not.toContain("Téléphone")
    expect(email.text).not.toContain("Fonction")
    expect(email).not.toHaveProperty("attachments")

    const volunteer = parseEngageForm(form(volunteering), NOW)
    if (volunteer.kind !== "valid") throw new Error("expected a valid offer")
    const text = engageEmail({ ...volunteer.message, locale: "fr", attachments: [] }).text
    expect(text).toContain("Domaines : Comptabilité, finance, microfinance, Informatique et numérique")
    expect(text).toContain("Disponibilité : Un ou deux jours par semaine")
    expect(text).toContain("Lieu : À distance")
  })
})

describe("documents", () => {
  const requests = [
    { doc: "cv", required: true },
    { doc: "letter", required: true },
    { doc: "diploma", required: false },
  ] as const

  it("require the required ones and accept the optional ones missing", () => {
    expect(filesProblems(requests, { cv: pdf(10) })).toEqual({ letter: "file_required" })
    expect(filesProblems(requests, { cv: pdf(10), letter: pdf(10) })).toEqual({})
  })

  it("refuse other types, even renamed; fall back on the extension when the browser gives no type", () => {
    expect(filesProblems(requests, { cv: pdf(10, "cv.png", "image/png"), letter: pdf(10) })).toEqual({ cv: "file_type" })
    expect(filesProblems(requests, { cv: pdf(10, "cv.pdf", "image/png"), letter: pdf(10) })).toEqual({ cv: "file_type" })
    expect(filesProblems(requests, { cv: pdf(10, "CV.DOCX", ""), letter: pdf(10) })).toEqual({})
  })

  it("share one 4 MB budget, and blame the largest file", () => {
    const half = FILES_MAX_BYTES / 2
    expect(filesProblems(requests, { cv: pdf(half), letter: pdf(half) })).toEqual({})
    expect(filesProblems(requests, { cv: pdf(half), letter: pdf(half - 1), diploma: pdf(1) })).toEqual({})
    expect(filesProblems(requests, { cv: pdf(half + 10), letter: pdf(half), diploma: pdf(1) })).toEqual({
      cv: "file_too_large",
    })
  })

  it("are named after the document and their owner, in plain ASCII", async () => {
    expect(attachmentName("Lettre de motivation", "Éloïse Ngo", "application/pdf")).toBe("Lettre de motivation - Eloise Ngo.pdf")
    expect(attachmentName("CV", 'a/b\\c"d\r\ne', "application/msword")).toBe("CV - a b c d e.doc")
    expect(attachmentName("CV", "", "application/pdf")).toBe("CV - candidat.pdf")

    const { attachments } = await readDocuments(form({ cv: pdf(1000, "x.docx", "") }), [{ doc: "cv", required: true }], {
      owner: "Éloïse Ngo",
      label: documentLabel,
    })
    expect(attachments).toMatchObject([{ doc: "cv", filename: "CV - Eloise Ngo.docx" }])
    expect(attachments[0].content.length).toBe(1000)
  })

  it("show the running total in each language", () => {
    expect(formatSize(1.25 * 1024 * 1024, "fr")).toBe("1,3 Mo")
    expect(formatSize(4 * 1024 * 1024, "en")).toBe("4 MB")
    expect(formatSize(2000, "fr")).toBe("0,1 Mo")
    expect(formatSize(FILES_MAX_BYTES + 10, "fr")).toBe("4,1 Mo")
  })
})

const applicant = {
  name: "Éloïse Ngo",
  email: "eloise@example.test",
  phone: "+237 6 99 00 00 00",
  city: "Yaoundé, Cameroun",
  message: "",
  consent: "on",
  started_at: String(NOW - 60_000),
}
const apply = (fields: Record<string, string | File>, kind: Opportunity["kind"] = "job") =>
  parseApplicationForm(form(fields), { kind, documents: DEFAULT_DOCUMENTS[kind], label: documentLabel, now: NOW })

describe("application form", () => {
  it("accepts a job application with its CV and letter, named after the applicant", async () => {
    const result = await apply({ ...applicant, cv: pdf(1000), letter: pdf(500, "lettre.docx", "") })
    expect(result.kind).toBe("valid")
    if (result.kind !== "valid") return
    expect(result.message.attachments.map((file) => file.filename)).toEqual([
      "CV - Eloise Ngo.pdf",
      "Lettre de motivation - Eloise Ngo.docx",
    ])
    expect(result.message).not.toHaveProperty("consent")
  })

  it("requires the phone, the city, the required documents and the consent", async () => {
    const result = await apply({ ...applicant, phone: "", city: "", consent: "", cv: pdf(10) })
    expect(result).toMatchObject({
      kind: "invalid",
      fieldErrors: { phone: "required", city: "required", letter: "file_required", consent: "consent_required" },
    })
    if (result.kind === "invalid") expect(result.fieldErrors).not.toHaveProperty("diploma")
  })

  it("asks an intern where they study, and a call for the organisation", async () => {
    const intern = await apply({ ...applicant, cv: pdf(10), letter: pdf(10) }, "internship")
    expect(intern).toMatchObject({ kind: "invalid", fieldErrors: { school: "required" } })

    const call = await apply({ ...applicant, proposal: pdf(10), profile: pdf(10) }, "call")
    expect(call).toMatchObject({ kind: "invalid", fieldErrors: { organization: "required" } })
    const named = await apply({ ...applicant, organization: "Coopérative Ndé", proposal: pdf(10), profile: pdf(10) }, "call")
    if (named.kind !== "valid") throw new Error("expected a valid call application")
    expect(named.message.attachments[0].filename).toBe("Proposition technique - Cooperative Nde.pdf")
  })

  it("checks the start date, and ignores fields the offer does not ask for", async () => {
    const files = { cv: pdf(10), letter: pdf(10) }
    const bad = await apply({ ...applicant, ...files, available_from: "next week" })
    expect(bad).toMatchObject({ fieldErrors: { available_from: "invalid_date" } })
    const good = await apply({ ...applicant, ...files, available_from: "2027-03-01", school: "ignored" })
    expect(good).toMatchObject({ kind: "valid", message: { available_from: "2027-03-01", school: "" } })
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

  it("use the usual documents of their kind, unless the offer lists its own", () => {
    expect(documentsFor(offer()).map(({ doc }) => doc)).toEqual(["cv", "letter", "enrolment"])
    const own = [{ doc: "cv", required: true }] as const
    expect(documentsFor(offer({ documents: [...own] }))).toEqual(own)
    expect(documentsFor(offer({ kind: "call" })).filter((item) => item.required).map(({ doc }) => doc)).toEqual([
      "proposal",
      "profile",
    ])
  })

  it("e-mail an application with every document attached", () => {
    const cv = { doc: "cv" as const, filename: "CV - Eloise Ngo.pdf", contentType: "application/pdf" as const, content: Buffer.from("x") }
    const email = applicationEmail(
      {
        ...applicant,
        organization: "",
        school: "Université de Dschang",
        available_from: "2027-03-01",
        attachments: [cv],
        locale: "fr",
      },
      offer(),
    )
    expect(email.subject).toBe("[Site ADAF] Candidature – Stage en communication – Éloïse Ngo")
    expect(email.attachments).toEqual([{ filename: cv.filename, content: cv.content, contentType: cv.contentType }])
    expect(email.text).toContain("Offre : Stage en communication (Stage, réf. stage-communication, date limite 31 janvier 2027)")
    expect(email.text).toContain("Disponible à partir du : 1er mars 2027")
    expect(email.text).toContain("- CV - Eloise Ngo.pdf")
    expect(email.text).not.toContain("Message :")
    expect(email.replyTo.address).toBe("eloise@example.test")
  })
})
