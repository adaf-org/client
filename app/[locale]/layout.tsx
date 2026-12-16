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
import { defaultLocale, isLocale, localeInfo, locales, localeStaticParams, toLocale } from "@/lib/i18n"
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/contants"
import { splitContacts } from "@/lib/utils"
import { socialLinks } from "@/lib/contact-content"
import { orNotFound } from "@/lib/api.client"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { atkinson, atkinsonItalic } from "@/lib/fonts"
import { DATA_SAVER_SCRIPT } from "@/lib/data-saver"
import { jsonLdScript, SITE_DESCRIPTION, siteJsonLd } from "@/lib/structured-data"
import { isDonateOpen } from "@/lib/donate-content"
import { href } from "@/lib/routes"

const defaultUrl = clientEnv.CLIENT_URL

const SITE_TITLE = "ADAF – Appropriate Development for Africa Foundation"

/**
 * Defaults for every page of a language (pages set their own title,
 * description and preview). ADAF is the site's author and publisher.
 */
export async function generateMetadata({ params }: Pick<RootLayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params
  const description = SITE_DESCRIPTION[toLocale(locale)]

  return {
    alternates: {
      languages: {
        ...Object.fromEntries(locales.map((l) => [localeInfo[l].hreflang, `/${l}`])),
        "x-default": `/${defaultLocale}`,
      },
    },
    metadataBase: new URL(defaultUrl),
    title: {
      default: SITE_TITLE,
      template: `%s | ${SITE_NAME}`,
    },
    description,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_TITLE, url: defaultUrl }],
    creator: SITE_TITLE,
    publisher: SITE_TITLE,
    robots: { index: true, follow: true },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
    },
    openGraph: {
      type: "website",
      url: defaultUrl,
      title: SITE_TITLE,
      description,
      images: [DEFAULT_OG_IMAGE],
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  }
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

  const jsonLd = siteJsonLd({
    siteUrl: defaultUrl,
    locale,
    logo: DEFAULT_OG_IMAGE.url,
    phones: splitContacts(globalData.footer.contact_phone),
    emails: splitContacts(globalData.footer.contact_email),
    sameAs: socialLinks(globalData.footer.social_links).map((social) => social.url),
    donateUrl: isDonateOpen() ? `${defaultUrl}${href(locale, "donate")}` : undefined,
  })

  return (
    <html lang={locale} className={`${atkinson.variable} ${atkinsonItalic.variable}`} suppressHydrationWarning>
      <head>
        {/* Before first paint, so hidden photos are never requested. */}
        <script dangerouslySetInnerHTML={{ __html: DATA_SAVER_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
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
