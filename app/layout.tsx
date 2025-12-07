import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Codenzic - Retail CRM Suite | Sales, Inventory & Customer Management",
  description:
    "All-in-one CRM for retail businesses. Manage sales, purchases, inventory, and customers with real-time updates and advanced analytics. Built for retailers who demand accuracy and speed.",
  generator: "v0.app",
  icons: {
    icon: "/icon.jpg",
    apple: "/icon.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codenzic.com",
    siteName: "Codenzic",
    title: "Codenzic - Retail CRM Suite | Sales, Inventory & Customer Management",
    description:
      "All-in-one CRM for retail businesses. Manage sales, purchases, inventory, and customers with real-time updates and advanced analytics. Built for retailers who demand accuracy and speed.",
    images: [
      {
        url: "/1.png",
        width: 1200,
        height: 630,
        alt: "Codenzic CRM Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Codenzic - Retail CRM Suite | Sales, Inventory & Customer Management",
    description:
      "All-in-one CRM for retail businesses. Manage sales, purchases, inventory, and customers with real-time updates and advanced analytics.",
    images: ["/1.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
