import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NABSTA - Your Neighborhood Marketplace | Buy & Sell Locally',
  description: 'Buy and sell locally with NABSTA. Find amazing deals in your neighborhood, list items in seconds, and connect with your community. Download free on iOS and Android.',
  keywords: 'marketplace, buy sell, local, neighborhood, classifieds, secondhand, used items',
  openGraph: {
    title: 'NABSTA - Your Neighborhood Marketplace',
    description: 'Buy and sell locally. Find amazing deals just around the corner.',
    type: 'website',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NABSTA - Your Neighborhood Marketplace',
    description: 'Buy and sell locally. Find amazing deals just around the corner.',
    images: ['/twitter-image.png'],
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

