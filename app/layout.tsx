import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import localFont from "next/font/local"
import "./globals.css"

const poiretOne = localFont({
  src: "../public/fonts/PoiretOne-Regular.ttf",
  variable: "--font-poiret",
  display: "swap",
})

export const metadata: Metadata = {
  title: "v0 App",
  description: "Created with v0",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${GeistSans.className} ${GeistMono.variable} ${poiretOne.variable} bg-background`}>
      <body>{children}</body>
    </html>
  )
}
