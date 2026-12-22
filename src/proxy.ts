/**
 * Next.js proxy file (renamed from middleware in Next.js 16).
 * Handles locale detection and routing for next-intl.
 * - Reads the NEXT_LOCALE cookie (set when user manually switches language)
 * - Falls back to the browser's Accept-Language header
 * - Defaults to English if no match is found
 */
import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === '/') {
    const target = request.nextUrl.clone();
    target.pathname = '/en';
    return NextResponse.redirect(target, 308);
  }
  return intlMiddleware(request);
}

export const config = {
  // Match all pathnames except for:
  // - Next.js internals (/_next/)
  // - API routes (/api/)
  // - Static files (favicon.ico, images, etc.)
  matcher: [
    '/',
    '/(am|en)/:path*',
    '/((?!api|_next/static|_next/image|favicon.ico|icon|apple-icon|opengraph-image|twitter-image|manifest\\.webmanifest|robots\\.txt|sitemap\\.xml|.*\\..*).*)',
  ],
};
