import type React from "react"
import type { Metadata } from "next"
import { Poppins, Roboto_Mono } from "next/font/google"
import { AppProviders } from "@/providers"
import { notFound } from "next/navigation"
import { SupportedLocales } from "@/types"
import "../globals.css"

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
})

const roboto_mono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["400"],
})

export const metadata: Metadata = {
  title: "ADAF - Appropriate Development for Africa Foundation",
  description:
    "Empowering African communities through sustainable development, inclusive finance, and grassroots innovation.",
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

  // Validate locale
  if (!Object.values(SupportedLocales).includes(locale as SupportedLocales)) {
    notFound()
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${poppins.variable} ${roboto_mono.variable} antialiased`}>
        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  )
}
