import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "InvestGuard - Detect & Prevent Investment Scams in India",
  description:
    "Protect yourself from fake trading apps and investment scams with real-time detection, SEBI verification, and community intelligence.",
  generator: "InvestGuard",
  keywords: "investment scams, trading app verification, SEBI check, fake broker detection, India investment security",
  authors: [{ name: "InvestGuard Team" }],
  openGraph: {
    title: "InvestGuard - Detect & Prevent Investment Scams",
    description: "Real-time scam detection for Indian investors. Verify platforms before you invest.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
