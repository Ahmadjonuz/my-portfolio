import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { WeatherThemeProvider } from '@/components/weather-theme-provider'
import { SiteHeader } from '@/components/site-header'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import './globals.css'
import './globals.css'


export const metadata: Metadata = {
  metadataBase: new URL('https://akhmadjon.uz'),
   alternates: {
    canonical: '/',
  },

  title: {
    default: 'Ahmadjon Karimov | Frontend Developer',
    template: '%s | Ahmadjon Karimov',
  },

  description:
    'Frontend developer specializing in React, Next.js, TypeScript, and modern responsive interfaces. Explore Ahmadjon Karimov’s projects, skills, and experience.',

  applicationName: 'Ahmadjon Karimov Portfolio',

  authors: [
    {
      name: 'Ahmadjon Karimov',
    },
  ],

  creator: 'Ahmadjon Karimov',
  publisher: 'Ahmadjon Karimov',
  category: 'technology',

  keywords: [
    'Ahmadjon Karimov',
    'Frontend Developer',
    'React Developer',
    'Next.js Developer',
    'TypeScript Developer',
    'Web Developer',
    'Portfolio',
  ],

  openGraph: {
    type: 'website',
    url: '/',
    locale: 'en_US',
    siteName: 'Ahmadjon Karimov Portfolio',
    title: 'Ahmadjon Karimov | Frontend Developer',
    description:
      'I build fast, responsive, and engaging web experiences with React, Next.js, and TypeScript.',
  },

  twitter: {
    card: 'summary',
    title: 'Ahmadjon Karimov | Frontend Developer',
    description:
      'I build fast, responsive, and engaging web experiences with React, Next.js, and TypeScript.',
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
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b1a33',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="bg-background font-sans antialiased">
        <WeatherThemeProvider>
          <SiteHeader/>
          {children}
        </WeatherThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
