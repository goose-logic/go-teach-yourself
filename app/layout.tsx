import type React from "react"
import type { Metadata } from "next"
import { Inter, Fraunces } from "next/font/google"
import "./globals.css"
import { PageTracker } from "@/components/page-tracker"
import { Analytics } from '@vercel/analytics/next'

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Go Teach Yourself — Design your own course",
  description:
    "Tell Go Teach Yourself what you want to learn. It builds a full curriculum, lessons, a study timetable, tests and projects tailored to how you want to study.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        <PageTracker />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
