import { localeInfo, type Locale } from "@/lib/i18n"

/**
 * Structured data (schema.org JSON-LD) shared by every page: ADAF as an NGO
 * and the website it publishes, linked by @id so search engines read them as
 * one organisation. Page-level data (articles, job offers, breadcrumbs) refers
 * to the organisation through ORGANIZATION_ID.
 */

/** ADAF in one sentence: the structured data's description and the site's default meta description. */
export const SITE_DESCRIPTION: Record<Locale, string> = {
  fr: "Association à but non lucratif fondée au Cameroun en 1992, l'ADAF œuvre pour un développement endogène porté par les populations, notamment par la microfinance (réseaux MC² et MUFFA).",
  en: "A non-profit association founded in Cameroon in 1992, ADAF works for home-grown development driven by local people, notably through microfinance (the MC² and MUFFA networks).",
}

export const organizationId = (siteUrl: string) => `${siteUrl}/#organization`

interface SiteJsonLdInput {
  siteUrl: string
  locale: Locale
  logo: string
  phones: string[]
  emails: string[]
  /** Social profile URLs. */
  sameAs: string[]
  /** The Faire un don page, once it is public. */
  donateUrl?: string
}

export function siteJsonLd({ siteUrl, locale, logo, phones, emails, sameAs, donateUrl }: SiteJsonLdInput) {
  const organization = {
    "@type": "NGO",
    "@id": organizationId(siteUrl),
    name: "ADAF – Appropriate Development for Africa Foundation",
    legalName: "Appropriate Development for Africa Foundation",
    alternateName: "ADAF",
    url: siteUrl,
    logo,
    foundingDate: "1992",
    founder: { "@type": "Person", name: "Kammogne Fokam", honorificPrefix: "Dr" },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nouvelle route Bastos, en face de la Banque mondiale",
      postOfficeBoxNumber: "11646",
      addressLocality: "Yaoundé",
      addressCountry: "CM",
    },
    description: SITE_DESCRIPTION[locale],
    ...(phones.length > 0 && { telephone: phones }),
    ...(emails.length > 0 && { email: emails }),
    ...(sameAs.length > 0 && { sameAs }),
    ...(donateUrl && {
      potentialAction: { "@type": "DonateAction", target: donateUrl, recipient: { "@id": organizationId(siteUrl) } },
    }),
  }

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/${locale}`,
    name: "ADAF",
    inLanguage: localeInfo[locale].hreflang,
    publisher: { "@id": organization["@id"] },
  }

  const graph: [typeof organization, typeof website] = [organization, website]
  return { "@context": "https://schema.org", "@graph": graph }
}

/** JSON for a <script type="application/ld+json">, safe against "</script>" in the data. */
export const jsonLdScript = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c")
