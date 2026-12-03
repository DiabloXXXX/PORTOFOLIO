import type React from "react"
import type { Metadata, Viewport } from "next"
import { DM_Sans, IBM_Plex_Mono, Instrument_Serif } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
})

const dmSans = DM_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans-main",
})

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono-main",
})

export const metadata: Metadata = {
  title: "Yugi Indra Prakasa — Data Science, SQL & Junior Developer",
  description:
    "Lulusan baru S1 Teknik Informatika Universitas Gunadarma (IPK 3,63/4,00) dengan sertifikasi BNSP Data Science, keahlian SQL Server & Oracle, serta pengalaman riset data, IT support, dan desain laporan korporat.",
  keywords: [
    "Yugi Indra Prakasa",
    "Data Analyst",
    "Data Science",
    "SQL Server",
    "Oracle Database",
    "IT Support",
    "Junior Web Developer",
    "Universitas Gunadarma",
  ],
  authors: [{ name: "Yugi Indra Prakasa" }],
  creator: "Yugi Indra Prakasa",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://yugiindra.vercel.app",
    title: "Yugi Indra Prakasa — Data Science, SQL & Junior Developer",
    description:
      "Fresh Graduate S1 Teknik Informatika Universitas Gunadarma (IPK 3,63/4,00) — BNSP Data Science, SQL Server & Oracle Intermediate.",
    siteName: "Yugi Indra Prakasa",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbfbfd",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body className={`${instrumentSerif.variable} ${dmSans.variable} ${ibmPlexMono.variable} antialiased`}>
        {children}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  )
}
