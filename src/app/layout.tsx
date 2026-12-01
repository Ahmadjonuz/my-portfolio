import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { AppProvider } from '@/lib/app-context';
import SiteHeader from '@/components/SiteHeader';
import CursorFollower from '@/components/CursorFollower';

export const metadata: Metadata = {
  metadataBase: new URL('https://akhmadjon.uz'),
  title: 'Ahmadjon Karimov | Frontend Developer, Network Engineer, DevOps Enthusiast',
  description:
    'Ahmadjon Karimov is a frontend developer with practical network engineering skills and a growing DevOps background. Tashkent, Uzbekistan.',
  openGraph: {
    title: 'Ahmadjon Karimov | Frontend Developer, Network Engineer, DevOps Enthusiast',
    description: 'Building interfaces. Configuring networks. Exploring infrastructure.',
    url: 'https://akhmadjon.uz',
    siteName: 'Ahmadjon Karimov Portfolio',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#090C0F',
};

// Applies the saved color mode before first paint (no flash).
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Hanken+Grotesk:wght@400..700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>
        <AppProvider>
          <CursorFollower />
          <SiteHeader />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
