import { NextRequest, NextResponse } from 'next/server'
import { locales, defaultLocale } from '@/lib/i18n'
import { legacyEnRedirects } from '@/lib/legacy-en-redirects'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const legacyDestination = legacyEnRedirects[pathname]
  if (legacyDestination) {
    const url = request.nextUrl.clone()
    url.pathname = legacyDestination
    return NextResponse.redirect(url, 301)
  }

  // Skip static files and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  // Skip paths that must keep their exact URLs for SEO/GSC
  // German and Polish are individual guides, not additional site-wide locales.
  if (pathname === '/de/markteintritt-tschechien' || pathname === '/pl/wejscie-na-rynek-czeski') return NextResponse.next()
  if (/^\/(de|pl)(\/|$)/.test(pathname)) {
    return new NextResponse(null, { status: 404, headers: { 'X-Robots-Tag': 'noindex' } })
  }
  if (
    (pathname === '/blog' || pathname.startsWith('/blog/')) ||
    pathname === '/czech-business-companies-register'
  ) {
    return NextResponse.next()
  }

  // Check if pathname already has a locale
  const hasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (hasLocale) return NextResponse.next()

  // The root always serves the same English HTML; language choice is client-side.
  if (pathname === '/') {
    const url = request.nextUrl.clone()
    url.pathname = '/en'
    return NextResponse.rewrite(url)
  }

  // Only known legacy paths get a locale redirect. Unknown paths remain 404.
  const legacyCsPaths = new Set([
    '/automatizace-obchodu-claude-chatgpt', '/automatizovane-osloveni',
    '/b2b-lead-generation', '/blog', '/client-reactivation', '/how-it-works',
    '/linkedin-outreach', '/privacy', '/reaktivace-klientu', '/resources',
    '/vlastni-outbound', '/workshop',
    '/resources/czech-business-companies-register',
    '/guides/b2b-lead-generation-in-the-czech-republic',
    '/guides/b2b-market-research-agency-czech-republic',
    '/guides/czech-market-entry-for-b2b-companies',
    '/guides/expand-b2b-sales-to-czech-republic',
  ])
  if (!legacyCsPaths.has(pathname)) return new NextResponse(null, { status: 404 })

  // Redirect existing legacy paths to the locale prefix.
  const url = request.nextUrl.clone()
  url.pathname = `/${defaultLocale}${pathname}`
  return NextResponse.redirect(url, 301)
}

export const config = {
  matcher: ['/((?!_next|api|favicon.ico|.*\\..*).*)'],
}
