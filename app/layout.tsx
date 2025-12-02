import type { Metadata } from 'next'
import './globals.css'

const siteUrl = 'https://nabsta.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'nabsta - Your Neighborhood Marketplace | Buy & Sell Locally',
    template: '%s | nabsta',
  },
  description: 'Buy and sell locally with nabsta. Find amazing deals in your neighborhood, list items in seconds, and connect with your community. Download free on iOS and Android.',
  keywords: ['marketplace', 'buy sell', 'local', 'neighborhood', 'classifieds', 'secondhand', 'used items', 'local deals', 'community marketplace'],
  authors: [{ name: 'nabsta' }],
  creator: 'nabsta',
  publisher: 'nabsta, Inc.',
  applicationName: 'nabsta',
  referrer: 'origin-when-cross-origin',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'nabsta',
    title: 'nabsta - Your Neighborhood Marketplace',
    description: 'Buy and sell locally. Find amazing deals just around the corner. Fast, safe, and free.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'nabsta - Your Neighborhood Marketplace',
        type: 'image/svg+xml',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@nabsta',
    creator: '@nabsta',
    title: 'nabsta - Your Neighborhood Marketplace',
    description: 'Buy and sell locally. Find amazing deals just around the corner. Fast, safe, and free.',
    images: {
      url: '/og-image.svg',
      alt: 'nabsta - Your Neighborhood Marketplace',
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  category: 'shopping',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#FF5D62" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body>{children}</body>
    </html>
  )
}

