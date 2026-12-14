import type React from "react"
import type { Metadata } from "next"
import { getGlobalPageData } from "@/actions"
import { Footer } from "@/components/global/Footer"
import { SiteHeader } from "@/components/global/SiteHeader"
import { TextureBackground } from "@/components/global/TextureBackground"
import { notFound } from "next/navigation"
import "../globals.css"
import { clientEnv } from "@/lib/env"
import { getDictionary } from "@/lib/dictionaries"
import { defaultLocale, isLocale, localeInfo, locales, localeStaticParams } from "@/lib/i18n"
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/contants"
import { isUsableProfileUrl, splitContacts } from "@/lib/utils"
import { orNotFound } from "@/lib/api.client"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { atkinson, atkinsonItalic } from "@/lib/fonts"
import { DATA_SAVER_SCRIPT } from "@/lib/data-saver"

const defaultUrl = clientEnv.CLIENT_URL

export const metadata: Metadata = {
  alternates: {
    languages: {
      ...Object.fromEntries(locales.map((l) => [localeInfo[l].hreflang, `/${l}`])),
      "x-default": `/${defaultLocale}`,
    },
  },
  metadataBase: new URL(defaultUrl),
  title: {
    default: "ADAF - Appropriate Development for Africa Foundation",
    template: `%s | ADAF`,
  },
  description:
    "Empowering African communities through sustainable development, inclusive finance, and grassroots innovation.",
  keywords: [
    "ADAF",
    "microfinance",
    "sustainable development",
    "Africa",
    "community empowerment",
    "non-profit",
    "financial inclusion",
    "rural development",
    "women empowerment",
    "MUFFA",
    "MC²",
    "Cameroon",
  ],
  authors: [
    {
      name: "Vincent Youmssi",
      url: "https://linkedin.com/in/mrvin100",
    },
    {
      name: "Kengni Esther Provisaline",
      url: "https://www.linkedin.com/in/esther-provisaline-kengne-8b54a729b/",
    },
  ],
  creator: "Mr. Évariste Takam",
  publisher: "ADAF Foundation",
  robots: { index: true, follow: true },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  openGraph: {
    type: "website",
    url: defaultUrl,
    title: "ADAF - Appropriate Development for Africa Foundation",
    description:
      "Empowering African communities through sustainable development, inclusive finance, and grassroots innovation.",
    images: [DEFAULT_OG_IMAGE],
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: "ADAF - Appropriate Development for Africa Foundation",
    description:
      "Empowering African communities through sustainable development, inclusive finance, and grassroots innovation.",
    images: [DEFAULT_OG_IMAGE.url],
    creator: "@mrvin100",
  },
}

interface RootLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return localeStaticParams()
}

export default async function RootLayout({ children, params }: Readonly<RootLayoutProps>) {
  const { locale } = await params

  if (!isLocale(locale)) notFound()

  // Only a CMS 404 is a "not found"; an outage must throw so ISR keeps the
  // last good page (and a first render falls through to global-error.tsx).
  const [globalData, dict] = await Promise.all([orNotFound(getGlobalPageData(locale)), getDictionary(locale)])

  const phones = splitContacts(globalData.footer.contact_phone)
  const emails = splitContacts(globalData.footer.contact_email)
  const sameAs = globalData.footer.social_links.map((social) => social.url).filter((url) => isUsableProfileUrl(url))

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: "ADAF - Appropriate Development for Africa Foundation",
    legalName: "Appropriate Development for Africa Foundation",
    alternateName: "ADAF",
    url: defaultUrl,
    logo: DEFAULT_OG_IMAGE.url,
    foundingDate: "1992",
    founder: {
      "@type": "Person",
      name: "Paul Kammogne Fokam",
      honorificPrefix: "Dr",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nouvelle route Bastos, en face de la Banque Mondiale",
      postOfficeBoxNumber: "11646",
      addressLocality: "Yaoundé",
      addressCountry: "CM",
    },
    description:
      "ADAF is a non-profit organization dedicated to microfinance and sustainable development, empowering African communities through training, financial access, and support for local entrepreneurship.",
    ...(phones.length > 0 && { telephone: phones }),
    ...(emails.length > 0 && { email: emails }),
    ...(sameAs.length > 0 && { sameAs }),
  }

  return (
    <html lang={locale} className={`${atkinson.variable} ${atkinsonItalic.variable}`} suppressHydrationWarning>
      <head>
        {/* Before first paint, so hidden photos are never requested. */}
        <script dangerouslySetInnerHTML={{ __html: DATA_SAVER_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-md bg-ink px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {dict.a11y.skip_to_content}
        </a>
        <div className="relative isolate flex min-h-screen flex-col">
          <TextureBackground />
          <SiteHeader header={globalData.header} locale={locale} dict={dict} />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer footer={globalData.footer} dict={dict} locale={locale} />
        </div>
        <SpeedInsights />
      </body>
    </html>
  )
}
