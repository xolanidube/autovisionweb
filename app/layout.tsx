import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AutoVision - 11 Spy Modes UI Automation Framework',
  description: 'The most powerful Windows UI automation framework with 11 spy modes. Automate any application with UIA, MSAA, Win32, Vision OCR, and more.',
  keywords: 'UI automation, RPA, Windows automation, screen scraping, accessibility, UIA, MSAA, OCR, computer vision',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
