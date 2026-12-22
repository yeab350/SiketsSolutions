/** Shared brand constants for Siket Solutions. */
import type { Metadata } from 'next';

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://siketsolutions.com';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
export const SITE_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || 'info@siketsolutions.com';
export const SITE_PHONES = [
  { display: '+251 900 678 770', href: '+251900678770' },
  { display: '+251 901 656 504', href: '+251901656504' },
] as const;
export const GOOGLE_BUSINESS_PROFILE_URL =
  process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL?.trim() || '';

export const OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Siket Solutions — Your success, built digitally.',
} as const;

export const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/siket_solutions',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@siket_solutions',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/siket-solutions/',
  },
] as const;

export const SITE_NAME = {
  en: 'Siket Solutions',
  am: 'ስኬት ሶሉሽንስ',
} as const;

export type Locale = keyof typeof SITE_NAME;

export function siteName(locale: string) {
  return locale === 'am' ? SITE_NAME.am : SITE_NAME.en;
}

/** Both locales use explicit URL prefixes. */
export function localeAlternates(path: string, locale: string): Metadata['alternates'] {
  const suffix = path === '/' ? '' : path;
  const enPath = `/en${suffix}`;
  const amPath = `/am${suffix}`;
  const en = SITE_URL ? `${SITE_URL}${enPath}` : enPath;
  const am = SITE_URL ? `${SITE_URL}${amPath}` : amPath;
  return {
    canonical: locale === 'am' ? am : en,
    languages: {
      en,
      am,
      'x-default': en,
    },
  };
}
