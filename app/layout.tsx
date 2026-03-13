import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Saus'n — Sauce That Hits Your Macros",
  description: 'High-protein, clean-ingredient sauces for fitness-conscious consumers. Invest in the future of condiments.',
  openGraph: {
    title: "Saus'n — Sauce That Hits Your Macros",
    description: 'High-protein, clean-ingredient sauces for fitness-conscious consumers.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
