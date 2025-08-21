import type React from "react"
import type { Metadata } from "next"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

export const metadata: Metadata = {
  title: "SteganoCrypt - Advanced Image Steganography",
  description: "Hide and reveal secret messages in images using advanced steganography technology",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: Arial, sans-serif;
  --font-sans: Arial, sans-serif;
  --font-mono: 'Courier New', monospace;
}
        `}</style>
      </head>
      <body className="font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
