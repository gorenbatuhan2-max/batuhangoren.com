import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import {
  Plus_Jakarta_Sans,
  Syne,
  Fraunces,
  Newsreader,
  IBM_Plex_Mono,
  Architects_Daughter,
  Playfair_Display,
} from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import { CopyGuard } from '@/components/copy-guard'
import { IletisimIzleme } from '@/components/iletisim-izleme'
import { IntroLoader } from '@/components/intro-loader'
import { JsonLd } from '@/components/json-ld'
import { siteConfig } from '@/lib/site-config'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
})

// Ana sayfanın tipografisi: italik serif gövde + teknik mono etiketler.
const newsreader = Newsreader({
  subsets: ['latin', 'latin-ext'],
  weight: ['200', '300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
})

// Başlıklar: yayın tipografisi gibi düz, normal ağırlıkta serif; vurgu kelimesi italik.
const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})

// Kot cetveli: mimarın paftaya elle yazdığı kot gibi dursun.
const kotYazisi = Architects_Daughter({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-kot',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Kahramanmaraş Mimarlık Ofisi`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [
    'Batuhan Gören',
    'Batuhan Gören Mimarlık',
    'mimarlık Kahramanmaraş',
    'Maraş mimar',
    'villa tasarımı Kahramanmaraş',
    'müstakil ev mimarisi',
    'bungalov tasarımı',
    'ahşap yapılar',
    'Onikişubat mimar',
    'çok katlı konut projesi',
    'belediye binaları projesi',
    'kamu binaları projeleri',
    'GES mimari projelendirme',
    'güneş enerji santralleri',
    'HES mimari projelendirme',
    'RES mimari projelendirme',
    'ruhsat projesi Kahramanmaraş',
    'uygulama projesi',
    'müteahhitlik danışmanlığı',
    'deprem güvenli yapı tasarımı',
    // Kullanıcıların asistanlara sorduğu hâliyle talep ifadeleri.
    'Kahramanmaraş mimarlık ofisi',
    'Kahramanmaraş villa yaptırmak',
    'Maraş villa mimarı',
    'Onikişubat mimarlık bürosu',
    'Elbistan mimar',
    'Pazarcık mimar',
    'Türkoğlu mimar',
    'mimari proje ücretleri Kahramanmaraş',
    'villa projesi çizdirmek',
  ],
  authors: [{ name: siteConfig.founder, url: siteConfig.url }],
  creator: siteConfig.founder,
  publisher: siteConfig.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Kahramanmaraş Mimarlık Ofisi`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Kahramanmaraş Mimarlık Ofisi`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: siteConfig.themeColor,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr" className={`dark bg-background ${plusJakarta.variable} ${syne.variable} ${fraunces.variable} ${newsreader.variable} ${plexMono.variable} ${kotYazisi.variable} ${playfair.variable}`}>
      <body className="antialiased font-sans">
        <JsonLd />
        <IntroLoader />
        <CopyGuard>{children}</CopyGuard>
        <Toaster />
        <IletisimIzleme />
        {process.env.NODE_ENV === 'production' && <Analytics />}
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=G-Z2GKSWB02W"
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-Z2GKSWB02W');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
