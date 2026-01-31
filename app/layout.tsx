import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { GoogleAnalytics } from '@/components/analytics'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://plansrow.com'),
  title: {
    default: 'Plansrow | 3D Laser Scanning & BIM Services',
    template: '%s | Plansrow',
  },
  description: 'Professional 3D laser scanning, BIM modeling, and as-built documentation services. 2-day deployment nationwide. 24-hour delivery. 2-4mm accuracy guaranteed. Free quotes within 24 hours.',
  keywords: [
    '3D laser scanning',
    'BIM modeling',
    'as-built drawings',
    'point cloud',
    'scan to BIM',
    'Revit modeling',
    'CAD drawings',
    'existing conditions',
    'reality capture',
    'LiDAR scanning',
    'architectural scanning',
    'MEP documentation',
  ],
  authors: [{ name: 'Plansrow' }],
  creator: 'Plansrow',
  publisher: 'Plansrow',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://plansrow.com',
    siteName: 'Plansrow',
    title: 'Plansrow | 3D Laser Scanning & BIM Services',
    description: 'Professional 3D laser scanning, BIM modeling, and as-built documentation services. 2-day deployment nationwide with 2-4mm accuracy.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Plansrow - 3D Laser Scanning & BIM Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Plansrow | 3D Laser Scanning & BIM Services',
    description: 'Professional 3D laser scanning, BIM modeling, and as-built documentation services.',
    images: ['/og-image.jpg'],
  },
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
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen bg-white font-sans antialiased">
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  )
}
