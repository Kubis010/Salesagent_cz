import Script from 'next/script'
import MeasurementScripts from '@/components/MeasurementScripts'
import SiteMotion from '@/components/layout/SiteMotion'
import '@/app/globals.css'
import { getTranslations } from '@/lib/i18n'
import BlogChrome from '@/components/layout/BlogChrome'
import { posts } from '@/lib/blog-posts'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ing. Petr Kubíček',
  identifier: '74388738',
  alternateName: 'SalesAgent.cz',
  url: 'https://salesagent.cz',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'info@salesagent.cz',
    contactType: 'sales',
    availableLanguage: ['Czech', 'English'],
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Generála Šišky 2082/26',
    addressLocality: 'Praha',
    postalCode: '143 00',
    addressCountry: 'CZ',
  },
}

export default function BlogDocument({ children, lang }: { children: React.ReactNode; lang: 'cs' | 'en' }) {
  const csT = getTranslations('cs')
  const enT = getTranslations('en')
  const enPaths = posts.filter((p) => p.lang === 'EN' && p.href.startsWith('/blog/')).map((p) => p.href)
  const currentYear = new Date().getFullYear()
  return (
    <html lang={lang}>
      <body className="site-shell">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <BlogChrome part="header" csT={csT} enT={enT} enPaths={enPaths} initialYear={currentYear} />
        <main className="site-content">{children}</main>
        <SiteMotion />
        <BlogChrome part="footer" csT={csT} enT={enT} enPaths={enPaths} initialYear={currentYear} />
        <MeasurementScripts />
        <Script
          src="https://towhdopfkjwvbfobvoli.supabase.co/functions/v1/contextual-loader?site=90f638ef-eab0-434d-85aa-7dfe88f6b44a"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
