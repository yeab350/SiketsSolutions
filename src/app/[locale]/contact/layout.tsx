import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { localeAlternates, siteName } from '@/lib/site';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  const seo = await getTranslations({ locale, namespace: 'seo' });
  const isAm = locale === 'am';
  const title = t('title');
  const brandedTitle = `${title} | ${siteName(locale)}`;
  const description = seo('contactDescription');

  return {
    title,
    description,
    openGraph: {
      type: 'website',
      locale: isAm ? 'am_ET' : 'en_US',
      alternateLocale: isAm ? ['en_US'] : ['am_ET'],
      title: brandedTitle,
      description,
      siteName: siteName(locale),
      url: `/${locale}/contact`,
    },
    alternates: localeAlternates('/contact', locale),
  };
}

export default async function ContactLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return children;
}