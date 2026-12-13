/** Shared brand constants for Siket Solutions. */
import type { Metadata } from 'next';

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'https://siketssolutions.vercel.app');

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
export const SITE_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || 'siketssolutions@gmail.com';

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
