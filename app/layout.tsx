import type { Metadata, Viewport } from 'next'
import { Barlow_Condensed, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
})

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://fitnesszonerajshahi.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Fitness Zone Rajshahi | Premier Dual-Branch Strength & Recovery Club',
  description:
    'Fitness Zone Rajshahi offers premier strength and conditioning across New Market and Bhadra branches. Train at both branches with one membership, free steam bath facilities, and dedicated female-only hours.',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
      {
        url: '/favicon.ico',
      },
    ],
    apple: '/apple-icon.png',
    shortcut: '/favicon.ico',
  },
  openGraph: {
    title: 'Fitness Zone Rajshahi | Premier Dual-Branch Gym',
    description:
      'Premier fitness & strength training in Rajshahi across New Market and Bhadra branches. One membership, two branches, complimentary steam bath, and dedicated female hours.',
    url: siteUrl,
    siteName: 'Fitness Zone Rajshahi',
    images: [
      {
        url: '/images/hero-gym-boy.jpg',
        width: 1280,
        height: 720,
        alt: 'Fitness Zone Rajshahi Strength Training',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fitness Zone Rajshahi | Premier Dual-Branch Gym',
    description: 'Premier fitness in Rajshahi. Dual-branch access at New Market & Bhadra More.',
    images: ['/images/hero-gym-boy.jpg'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#111211',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
