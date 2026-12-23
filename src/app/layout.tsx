import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'myMakan — Malaysian Food in Melbourne',
  description: 'Discover the best Malaysian food and restaurants in Melbourne. From Nasi Lemak to Char Kway Teow, find where to get your Malaysian fix in Australia.',
  keywords: 'Malaysian food Melbourne, Nasi Lemak Melbourne, mamak Melbourne, Malaysian restaurant Melbourne',
  openGraph: {
    title: 'myMakan — Malaysian Food in Melbourne',
    description: 'Your guide to Malaysian food in Melbourne. Find dishes, restaurants, and satisfy that Malaysian food craving, can?',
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
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
