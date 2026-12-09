import type { Metadata } from 'next'
import Script from 'next/script'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { site, THEME_KEY } from '@/data/site'
import { I18nProvider } from '@/i18n/I18nProvider'
import './globals.css'

const themeScript = `try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){}`

const title = `${site.name} — ${site.tagline}`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: [{ url: '/favicon-128x128.png', sizes: '128x128', type: 'image/png' }],
  },
  openGraph: {
    title,
    description: site.description,
    type: 'website',
    url: site.url,
    siteName: site.name,
    images: [{ url: '/thumbnail.png', width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: site.description,
    images: ['/thumbnail.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the script below sets data-theme before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved (or OS) theme before first paint so there is no flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Script
          strategy="afterInteractive"
          src="https://analytics.xeusnguyen.xyz/script.js"
          data-website-id="6c2142a0-ff3f-4c50-82d3-9936b776de74"
        />
      </head>
      <body>
        <I18nProvider>
          <Header />
          {children}
          <Footer />
        </I18nProvider>
      </body>
    </html>
  )
}
