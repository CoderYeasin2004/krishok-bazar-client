import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { LanguageProvider } from "@/components/language-provider"
import { ConditionalFooter } from "@/components/layout/conditional-footer"
import { SiteNavbar } from "@/components/layout/site-navbar"
import { SkipLink } from "@/components/layout/skip-link"
import { LocalizedMetadata } from "@/components/localized-metadata"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toast"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: "Krishok Bazar — Fresh harvests, pre-ordered",
    template: "%s · Krishok Bazar",
  },
  description:
    "Pre-order fresh, seasonal harvests directly from Bangladeshi farms and receive them at your door.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <Toaster>
              <LocalizedMetadata />
              <SkipLink />
              <div className="flex min-h-svh flex-col">
                <SiteNavbar />
                <main id="main-content" className="flex-1">
                  {children}
                </main>
                <ConditionalFooter />
              </div>
            </Toaster>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
