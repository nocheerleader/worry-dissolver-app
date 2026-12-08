import type React from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import localFont from "next/font/local"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const poiretOne = localFont({
  src: "../public/fonts/PoiretOne-Regular.ttf",
  variable: "--font-poiret",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Dissolve Your Worries — a quiet place to let go",
  description:
    "Feeling anxious or stuck in your head? Write or say what's bothering you, watch it dissolve, then take a slow breath. Nothing is saved.",
  applicationName: "Dissolve Your Worries",
  openGraph: {
    title: "Dissolve Your Worries",
    description: "A quiet place to write down what's weighing on you, and let it go.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dissolve Your Worries",
    description: "A quiet place to write down what's weighing on you, and let it go.",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f5f4" },
    { media: "(prefers-color-scheme: dark)", color: "#122020" },
  ],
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
      className={`${GeistSans.variable} ${GeistMono.variable} ${poiretOne.variable} bg-background`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
