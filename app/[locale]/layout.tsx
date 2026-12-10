import type React from "react"
import type { Metadata } from "next"
import { getGlobalPageData, getAvailableLocales } from "@/actions"
import { Footer, Navbar } from "@/components/global"
import { AppProviders } from "@/providers"
import { notFound } from "next/navigation"
import { SupportedLocales } from "@/types"
import "../globals.css"
import { clientEnv } from "@/lib/env"
import { getDictionary, mapToLocale } from "@/lib/dictionaries"
import { TextureBackground } from "@/components/global/TextureBackground"
import { DEFAULT_LOCALE } from "@/lib/language-config"
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/contants"
import { isUsableProfileUrl, splitContacts } from "@/lib/utils"
import { orNotFound } from "@/lib/api.client"
import { SpeedInsights } from "@vercel/speed-insights/next"

// Fonts are provided via CSS variables in globals.css to avoid build-time network fetch.

const defaultUrl = clientEnv.CLIENT_URL

export const metadata: Metadata = {
  alternates: {
    languages: {
      "en-US": "/en",
      "fr-FR": "/fr",
      "x-default": `/${DEFAULT_LOCALE}`,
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

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }]
}

export default async function RootLayout({
  children,
  params,
}: Readonly<RootLayoutProps>) {
  const { locale } = await params

  if (!Object.values(SupportedLocales).includes(locale as SupportedLocales)) {
    notFound()
  }

  // Only a CMS 404 is a "not found"; an outage must throw so ISR keeps the
  // last good page (and a first render falls through to global-error.tsx).
  const [globalData, languagesData, dict] = await Promise.all([
    orNotFound(getGlobalPageData(locale)),
    getAvailableLocales(),
    getDictionary(mapToLocale(locale)),
  ])

  const supportedLanguages = languagesData.filter((lang) =>
    Object.values(SupportedLocales).includes(lang.code as SupportedLocales),
  )

  const phones = splitContacts(globalData.footer.contact_phone)
  const emails = splitContacts(globalData.footer.contact_email)
  const sameAs = globalData.footer.social_links
    .map((social) => social.url)
    .filter((url) => isUsableProfileUrl(url))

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
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`antialiased scroll-smooth`}>
        <AppProviders>
          <div className="relative min-h-screen w-full bg-neutral-50 text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
            <TextureBackground />
            <Navbar
              header={globalData.header}
              languages={supportedLanguages}
              currentLocale={locale}
            />
            <main className="flex-1 relative z-0">{children}</main>
            <Footer footer={globalData.footer} dict={dict} />
          </div>
        </AppProviders>
        <SpeedInsights />
      </body>
    </html>
  )
}
