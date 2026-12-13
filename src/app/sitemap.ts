/**
 * Sitemap — Automatically generated for Siket Solutions.
 * Lists all pages in both English and Amharic for Google indexing.
 */
import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const BASE_URL = SITE_URL || 'https://siketssolutions.vercel.app';
const locales = ['en', 'am'] as const;
const pages = ['', '/services', '/portfolio', '/about', '/contact'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const page of pages) {
    const alternates = {
      languages: {
        en: `${BASE_URL}/en${page}`,
        am: `${BASE_URL}/am${page}`,
      },
    };

    for (const locale of locales) {
      entries.push({
        url: `${BASE_URL}/${locale}${page}`,
        lastModified,
        changeFrequency: page === '' ? 'weekly' : 'monthly',
        priority: page === '' ? (locale === 'en' ? 1.0 : 0.9) : 0.8,
        alternates,
      });
    }
  }

  return entries;
}
