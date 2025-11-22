import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "../globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import type { Locale } from "@/lib/i18n/config"
import { locales } from "@/lib/i18n/config"
import { PropsWithChildren } from "react"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Yevhenii Soliuk - Full Stack Developer",
  description: "Portfolio of Yevhenii Soliuk, a Middle Full-Stack Developer specializing in React, Node.js, and Web3",
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

type LocaleLayoutProps = PropsWithChildren & {
  params: {
    locale: Locale
  }
};

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
