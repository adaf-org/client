import type { Locale } from "@/lib/i18n"
import type { DocumentRequest } from "@/lib/schemas/files"
import { organizationId } from "@/lib/structured-data"

type Text = Record<Locale, string>

/**
 * Jobs, internships, volunteering roles and calls for applications or
 * proposals, shaped like a future Strapi "opportunity" collection. Empty until
 * ADAF publishes one (request list: open calls and jobs): the S'engager page
 * then says no offer is open, and no detail page exists.
 *
 * Dates are calendar days in Yaoundé time (UTC+1, no daylight saving). An
 * opportunity is open until the end of its deadline day; after that its page
 * stays reachable, marked closed, without the form or the job-posting data.
 */

export const OPPORTUNITY_KINDS = ["job", "internship", "volunteer", "call"] as const
export type OpportunityKind = (typeof OPPORTUNITY_KINDS)[number]

/** schema.org employmentType values. */
export type EmploymentType = "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "TEMPORARY" | "INTERN" | "VOLUNTEER"

export interface Opportunity {
  /** URL segment, the same in every language. */
  slug: string
  kind: OpportunityKind
  title: Text
  location: Text
  employmentType?: EmploymentType
  /** One sentence for the list. */
  summary: Text
  /** Paragraphs of the detail page. */
  description: Text[]
  /** YYYY-MM-DD. */
  publishedOn: string
  /** Last day to apply, YYYY-MM-DD. */
  deadline: string
  /** Apply through the site's form, with the documents attached; otherwise by e-mail. */
  applyOnline: boolean
  /** What to send, when it differs from the usual list for this kind (see DEFAULT_DOCUMENTS). */
  documents?: DocumentRequest[]
}

/**
 * What an application usually includes, per kind of offer. The offer page
 * lists them and the form asks for them, so both always agree. To confirm
 * with ADAF (request list: application procedure).
 */
export const DEFAULT_DOCUMENTS: Record<OpportunityKind, DocumentRequest[]> = {
  job: [
    { doc: "cv", required: true },
    { doc: "letter", required: true },
    { doc: "diploma", required: false },
  ],
  internship: [
    { doc: "cv", required: true },
    { doc: "letter", required: true },
    { doc: "enrolment", required: false },
  ],
  volunteer: [
    { doc: "cv", required: true },
    { doc: "letter", required: false },
  ],
  call: [
    { doc: "proposal", required: true },
    { doc: "profile", required: true },
    { doc: "budget", required: false },
    { doc: "legal", required: false },
  ],
}

export function documentsFor(opportunity: Pick<Opportunity, "kind" | "documents">): DocumentRequest[] {
  return opportunity.documents?.length ? opportunity.documents : DEFAULT_DOCUMENTS[opportunity.kind]
}

export const OPPORTUNITIES: Opportunity[] = []

const YAOUNDE_OFFSET = "+01:00"

/** The last moment to apply: 23:59:59 on the deadline day, Yaoundé time. */
export function deadlineEnd(opportunity: Pick<Opportunity, "deadline">): Date {
  return new Date(`${opportunity.deadline}T23:59:59${YAOUNDE_OFFSET}`)
}

export function isOpen(opportunity: Pick<Opportunity, "deadline">, now: Date = new Date()): boolean {
  return now.getTime() <= deadlineEnd(opportunity).getTime()
}

/** Open opportunities, the closest deadline first. */
export function openOpportunities(list: Opportunity[] = OPPORTUNITIES, now: Date = new Date()): Opportunity[] {
  return list.filter((item) => isOpen(item, now)).sort((a, b) => a.deadline.localeCompare(b.deadline))
}

export function opportunityBySlug(slug: string, list: Opportunity[] = OPPORTUNITIES): Opportunity | undefined {
  return list.find((item) => item.slug === slug)
}

/** "15 janvier 2027" / "15 January 2027"; French writes the first day "1er". */
export function formatDay(day: string, locale: Locale): string {
  const text = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${day}T00:00:00Z`))
  return locale === "fr" ? text.replace(/^1 /, "1er ") : text
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

/**
 * schema.org JobPosting for Google's job search, for an open job, internship
 * or volunteering role (not for calls for proposals).
 */
export function jobPostingJsonLd(
  opportunity: Opportunity,
  locale: Locale,
  { pageUrl, siteUrl, now = new Date() }: { pageUrl: string; siteUrl: string; now?: Date },
): Record<string, unknown> | null {
  if (opportunity.kind === "call" || !isOpen(opportunity, now)) return null
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: opportunity.title[locale],
    description: opportunity.description.map((paragraph) => `<p>${escapeHtml(paragraph[locale])}</p>`).join(""),
    datePosted: opportunity.publishedOn,
    validThrough: `${opportunity.deadline}T23:59:59${YAOUNDE_OFFSET}`,
    ...(opportunity.employmentType && { employmentType: opportunity.employmentType }),
    url: pageUrl,
    hiringOrganization: {
      "@type": "Organization",
      "@id": organizationId(siteUrl),
      name: "ADAF – Appropriate Development for Africa Foundation",
      sameAs: siteUrl,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: opportunity.location[locale],
        addressCountry: "CM",
      },
    },
  }
}
