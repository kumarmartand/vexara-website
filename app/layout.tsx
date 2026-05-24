import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://vexara.ai'),
  title: 'Vexara — Intelligence, Refined',
  description: 'The operating system for intelligent futures. AI infrastructure reimagined — where intelligence becomes experience.',
  keywords: ['AI', 'artificial intelligence', 'enterprise AI', 'machine learning', 'Vexara'],
  authors: [{ name: 'Vexara' }],
  creator: 'Vexara',
  publisher: 'Vexara',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://vexara.ai',
    title: 'Vexara — Intelligence, Refined',
    description: 'The operating system for intelligent futures.',
    siteName: 'Vexara',
    images: [
      {
        url: '/brand/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Vexara — Intelligence, Refined',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vexara — Intelligence, Refined',
    description: 'The operating system for intelligent futures.',
    images: ['/brand/og-image.png'],
  },
  icons: {
    icon: '/brand/logo-icon.svg',
    apple: '/brand/logo-icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#0B1020',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-obsidian text-ivory antialiased">
        {children}
      </body>
    </html>
  )
}
