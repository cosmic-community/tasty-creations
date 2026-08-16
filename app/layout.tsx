import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Maison Lumière | Michelin-Starred Fine Dining',
    template: '%s | Maison Lumière',
  },
  description:
    'Maison Lumière is a Michelin-starred dining destination celebrating refined French cuisine, exceptional service, and unforgettable evenings. Reserve your table today.',
  keywords: [
    'fine dining',
    'Michelin star restaurant',
    'Maison Lumière',
    'French cuisine',
    'tasting menu',
    'reservations',
  ],
  openGraph: {
    title: 'Maison Lumière | Michelin-Starred Fine Dining',
    description:
      'An editorial celebration of refined French cuisine, seasonal ingredients, and quiet luxury.',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍽️</text></svg>"
        />
        {/* Console capture script for dashboard debugging */}
        <script src="/dashboard-console-capture.js" />
              <script defer src="https://insights.cosmicinsights.dev/script.js" data-project="6a812305d2b3d9de631ede61"></script>
      </head>
      <body className="font-body bg-ivory text-charcoal antialiased">
        <Header />
        <main className="pt-20">{children}</main>
        <Footer />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}