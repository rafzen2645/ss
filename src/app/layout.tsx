import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Siraj Iron Pvt. Ltd. - Premium Steel & Iron Products',
    template: '%s | Siraj Iron Pvt. Ltd.',
  },
  description: 'Leading provider of premium steel and iron products in Bangladesh. Offering precision cutting, sheet forging, pipe cores, and coil forming services.',
  keywords: ['steel', 'iron', 'Bangladesh', 'precision cutting', 'sheet forging', 'pipe cores', 'coil forming', 'Siraj Iron'],
  authors: [{ name: 'Siraj Iron Pvt. Ltd.' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'Siraj Iron Pvt. Ltd.',
    title: 'Siraj Iron Pvt. Ltd. - Premium Steel & Iron Products',
    description: 'Leading provider of premium steel and iron products in Bangladesh.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Siraj Iron Pvt. Ltd.',
    description: 'Leading provider of premium steel and iron products in Bangladesh.',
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
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
