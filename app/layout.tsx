import 'css/tailwind.css'
import 'remark-github-blockquote-alert/alert.css'

import { Geist, Geist_Mono, Newsreader } from 'next/font/google'
import { Analytics, AnalyticsConfig } from 'pliny/analytics'
import Header from '@/components/Header'
import SectionContainer from '@/components/SectionContainer'
import Footer from '@/components/Footer'
import PageTransition from '@/components/PageTransition'
import ScrollProgress from '@/components/ScrollProgress'
import ScrollToTop from '@/components/ScrollToTop'
import experience from '@/data/experience'
import siteMetadata from '@/data/siteMetadata'
import { ThemeProviders } from './theme-providers'
import { Metadata } from 'next'

const geist = Geist({ subsets: ['latin'], display: 'swap', variable: '--font-geist' })

const geistMono = Geist_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-geist-mono' })

const newsreader = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  axes: ['opsz'],
  variable: '--font-newsreader',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: './',
    siteName: siteMetadata.title,
    locale: 'en_US',
    type: 'website',
  },
  alternates: {
    canonical: './',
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
  twitter: {
    title: siteMetadata.title,
    card: 'summary_large_image',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Without an ID the tracking script has nothing to report to
  const hasAnalytics = Boolean(siteMetadata.analytics?.umamiAnalytics?.umamiWebsiteId)

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteMetadata.siteUrl}/#person`,
        name: 'Youssef Bastawisy',
        url: siteMetadata.siteUrl,
        image: `${siteMetadata.siteUrl}/static/images/youssef-about.jpg`,
        jobTitle: 'AI Engineer',
        email: `mailto:${siteMetadata.email}`,
        worksFor: experience
          .filter((role) => role.current)
          .map((role) => ({ '@type': 'Organization', name: role.company })),
        sameAs: [siteMetadata.linkedin, siteMetadata.github],
        knowsAbout: [
          'Agentic AI',
          'Multi-Agent Orchestration',
          'Retrieval-Augmented Generation',
          'Large Language Models',
          'Function Calling & Tool Use',
          'Structured Outputs',
          'Machine Learning',
          'Natural Language Processing',
          'Python',
          'MLOps',
        ],
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Pharos University in Alexandria',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteMetadata.siteUrl}/#website`,
        name: siteMetadata.title,
        url: siteMetadata.siteUrl,
        description: siteMetadata.description,
        inLanguage: 'en-US',
        publisher: { '@id': `${siteMetadata.siteUrl}/#person` },
      },
    ],
  }

  return (
    <html
      lang={siteMetadata.language}
      className={`${geist.variable} ${geistMono.variable} ${newsreader.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="msapplication-TileColor" content="#006db4" />
        <meta name="theme-color" content="#0d0908" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {/* Additional SEO Meta Tags */}
        <meta name="author" content="Youssef Bastawisy" />
        <meta
          name="keywords"
          content="AI Engineer, Agentic AI, LLMs, RAG, Multi-Agent Systems, Function Calling, Machine Learning, NLP, Python, LLMOps"
        />
      </head>
      <body className="overflow-x-clip bg-gray-50 font-sans text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
        <ThemeProviders>
          <a
            href="#main"
            className="sr-only z-[70] rounded-full bg-gray-950 px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <ScrollToTop />
          {hasAnalytics && (
            <Analytics analyticsConfig={siteMetadata.analytics as AnalyticsConfig} />
          )}
          <Header />
          <SectionContainer>
            <main id="main">
              <PageTransition>{children}</PageTransition>
            </main>
          </SectionContainer>
          <Footer />
        </ThemeProviders>
      </body>
    </html>
  )
}
