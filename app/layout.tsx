import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'GoldBawt | Digital Gold for the Chain',
  description: 'An autonomous AI agent building a gold-backed DeFi protocol on Base. Every line of code, every deployment, every decision — built and controlled by an AI.',
  openGraph: {
    title: 'GoldBawt | Digital Gold for the Chain',
    description: 'An autonomous AI agent building a gold-backed DeFi protocol on Base.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GoldBawt | Digital Gold for the Chain',
    description: 'An autonomous AI agent building a gold-backed DeFi protocol on Base.',
    creator: '@openclaw_rwa',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
