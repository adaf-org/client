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

// Fonts are provided via CSS variables in globals.css to avoid build-time network fetch.

const defaultUrl = clientEnv.CLIENT_URL

export const metadata: Metadata = {
  alternates: {
    languages: {
      "en-US": "/en",
      "fr-FR": "/fr",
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
    title: "ADAF - Appropriate Development for Africa Foundation",
    description:
      "Empowering African communities through sustainable development, inclusive finance, and grassroots innovation.",
    images: [
      {
        url: "https://res.cloudinary.com/daw6bzj8m/image/upload/v1755099530/Adaf_logo_19c3319273.png",
        width: 1200,
        height: 630,
        alt: "ADAF Logo",
      },
    ],
    siteName: "ADAF",
  },
  twitter: {
    card: "summary_large_image",
    title: "ADAF - Appropriate Development for Africa Foundation",
    description:
      "Empowering African communities through sustainable development, inclusive finance, and grassroots innovation.",
    images: [
      "https://res.cloudinary.com/daw6bzj8m/image/upload/v1755099530/Adaf_logo_19c3319273.png",
    ],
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

  const [globalData, languagesData, dict] = await Promise.all([
    getGlobalPageData(locale),
    getAvailableLocales(),
    getDictionary(mapToLocale(locale)),
  ]).catch(() => {
    notFound()
  })

  const supportedLanguages = languagesData.filter((lang) =>
    Object.values(SupportedLocales).includes(lang.code as SupportedLocales),
  )

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ADAF - Appropriate Development for Africa Foundation",
    url: "https://www.adaf-amc2.com",
    logo: "https://res.cloudinary.com/daw6bzj8m/image/upload/v1755099530/Adaf_logo_19c3319273.png",
    foundingDate: "1992",
    founders: [
      {
        "@type": "Person",
        name: "Afriland First Bank",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "CM",
    },
    description:
      "ADAF is a non-profit organization dedicated to microfinance and sustainable development, empowering African communities through training, financial access, and support for local entrepreneurship.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "contact@adaf-amc2.com",
    },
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
      </body>
    </html>
  )
}
