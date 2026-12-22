/** Renders Schema.org BreadcrumbList JSON-LD for inner pages. */
import { SITE_URL } from '@/lib/site';

interface BreadcrumbJsonLdProps {
  locale: string;
  path: string;
  name: string;
}

export default function BreadcrumbJsonLd({ locale, path, name }: BreadcrumbJsonLdProps) {
  const isAm = locale === 'am';
  const baseUrl = SITE_URL || 'https://siketsolutions.com';
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isAm ? 'መነሻ' : 'Home',
        item: `${baseUrl}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name,
        item: `${baseUrl}/${locale}${normalizedPath}`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
