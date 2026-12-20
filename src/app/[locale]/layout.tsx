/**
 * Root layout for the [locale] route segment.
 * Sets up:
 *  - HTML lang attribute (for correct font rendering and accessibility)
 *  - Google Fonts: Inter (Latin) + Noto Sans Ethiopic (Amharic)
 *  - next-intl message provider
 *  - Theme (light/dark) via data-theme attribute
 *  - JSON-LD structured data for LocalBusiness (SEO)
 *  - Open Graph and hreflang meta tags
 */
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Noto_Sans_Ethiopic } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { ThemeProvider } from '@/components/ThemeProvider';
import { MotionProvider } from '@/components/MotionProvider';
import { ScrollProgress } from '@/components/motion';
import { localeAlternates, SITE_EMAIL, SITE_NAME, SITE_URL, SOCIAL_LINKS, siteName } from '@/lib/site';
import '../globals.css';

// Latin font — Plus Jakarta Sans for crisp modern agency typography
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

// Ethiopic font — Noto Sans Ethiopic for correct Amharic rendering
const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  variable: '--font-ethiopic',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

function localBusinessJsonLd(locale: string) {
  const isAm = locale === 'am';
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: isAm ? SITE_NAME.am : SITE_NAME.en,
    alternateName: isAm ? SITE_NAME.en : SITE_NAME.am,
    description: isAm
      ? 'ስኬት ሶሉሽንስ በአዲስ አበባ ለሚገኙ ቢዝነሶች ድረ-ገጽ፣ ድር እና ሞባይል አፕ፣ የGoogle Business Profile አስተዳደር፣ አካባቢያዊ SEO፣ ትንታኔ እና ቀጣይ ድጋፍ ይሰጣል።'
      : 'Siket Solutions builds websites, web and mobile apps, Google Business Profiles, local SEO, analytics, and ongoing support for businesses in Addis Ababa.',
    email: SITE_EMAIL,
    logo: SITE_URL ? `${SITE_URL}/brand/logo.svg` : '/brand/logo.svg',
    ...(SITE_URL ? { url: SITE_URL } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: isAm ? 'አዲስ አበባ' : 'Addis Ababa',
      addressCountry: 'ET',
    },
    areaServed: {
      '@type': 'City',
      name: 'Addis Ababa',
      containedInPlace: {
        '@type': 'Country',
        name: 'Ethiopia',
      },
    },
    availableLanguage: ['English', 'Amharic'],
    sameAs: SOCIAL_LINKS.map((item) => item.href),
  };
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seo' });
  const name = siteName(locale);

  return {
    ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
    title: {
      default: t('defaultTitle'),
      template: `%s | ${name}`,
    },
    description: t('defaultDescription'),
    keywords: locale === 'am'
      ? ['ድረ-ገጽ ዲዛይን አዲስ አበባ', 'ሞባይል አፕ', 'Google Business Profile', 'አካባቢያዊ SEO', 'ስኬት ሶሉሽንስ', 'Siket Solutions']
      : ['web design Addis Ababa', 'app development Ethiopia', 'Google Business Profile Ethiopia', 'local SEO Addis Ababa', 'Siket Solutions', 'ስኬት ሶሉሽንስ'],
    authors: [{ name: SITE_NAME.en }],
    openGraph: {
      type: 'website',
      locale: locale === 'am' ? 'am_ET' : 'en_US',
      alternateLocale: locale === 'am' ? ['en_US'] : ['am_ET'],
      url: SITE_URL ? `${SITE_URL}/${locale}` : `/${locale}`,
      siteName: name,
      title: t('ogTitle'),
      description: t('defaultDescription'),
    },
    twitter: {
      card: 'summary_large_image',
      title: t('ogTitle'),
      description: t('defaultDescription'),
    },
    alternates: localeAlternates('/', locale),
    verification: {
      google: 'JCH_nIoNF1Yir7P17giHrgMgooJiiaOdYajRRaEK03o',
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Validate locale — 404 for unknown locales
  if (!routing.locales.includes(locale as 'en' | 'am')) {
    notFound();
  }

  setRequestLocale(locale);

  // Load messages for the current locale
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-theme="light"
      suppressHydrationWarning
      className={`${jakarta.variable} ${notoSansEthiopic.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('kd-theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd(locale)) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <MotionProvider>
            <ScrollProgress />
            <NextIntlClientProvider messages={messages}>
              <div key={locale} className="locale-fade-in">
                {children}
              </div>
            </NextIntlClientProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
