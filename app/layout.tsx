import type React from "react"
import type { Metadata } from "next/head"
import { Open_Sans, Work_Sans } from "next/font/google"
import "./globals.css"

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
})

const workSans = Work_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-work-sans",
})

export const metadata: Metadata = {
  title: "Llantas Loja: Venta e Instalación de Llantas en Loja, Ecuador",
  description: "Llantas Loja: venta, instalación y envíos de llantas premium en Loja. Cotiza ahora vía WhatsApp.",
  keywords: "venta llantas Loja, instalación llantas Ecuador, Bridgestone, Michelin, Continental",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${openSans.variable} ${workSans.variable} antialiased`}>
      <head>
        <link rel="canonical" href="https://llantasloja.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans">{children}</body>
    </html>
  )
}
