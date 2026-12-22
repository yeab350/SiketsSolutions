import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { localeAlternates, OG_IMAGE, siteName } from '@/lib/site';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const seo = await getTranslations({ locale, namespace: 'seo' });
  const isAm = locale === 'am';
  const title = seo('contactTitle');
  const description = seo('contactDescription');

  return {
    title: { absolute: title },
    description,
    openGraph: {
      type: 'website',
      locale: isAm ? 'am_ET' : 'en_US',
      alternateLocale: isAm ? ['en_US'] : ['am_ET'],
      title,
      description,
      siteName: siteName(locale),
      url: `/${locale}/contact`,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE],
    },
    alternates: localeAlternates('/contact', locale),
  };
}

export default async function ContactLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <BreadcrumbJsonLd locale={locale} path="/contact" name={locale === 'am' ? 'ያግኙን' : 'Contact'} />
      {children}
    </>
  );
}