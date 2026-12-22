/**
 * Services page — Detailed breakdown of each service offering.
 * Each service gets its own full section with:
 *  - Icon and title
 *  - Description
 *  - Feature list with checkmarks
 *  - CTA to contact
 */
import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Check, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import CtaBannerCard from '@/components/home/CtaBannerCard';
import { ServiceIcon } from '@/components/ServiceIcon';
import { localeAlternates, OG_IMAGE, siteName } from '@/lib/site';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const seo = await getTranslations({ locale, namespace: 'seo' });
  const title = seo('servicesTitle');
  const brandedTitle = `${title} | ${siteName(locale)}`;
  const description = seo('servicesDescription');
  return {
    title,
    description,
    openGraph: {
      type: 'website',
      locale: locale === 'am' ? 'am_ET' : 'en_US',
      alternateLocale: locale === 'am' ? ['en_US'] : ['am_ET'],
      title: brandedTitle,
      description,
      siteName: siteName(locale),
      url: `/${locale}/services`,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: brandedTitle,
      description,
      images: [OG_IMAGE],
    },
    alternates: localeAlternates('/services', locale),
  };
}

const services = [
  {
    id: 'web-design',
    key: 'web',
    image: '/services/web-development.svg',
    alt: {
      en: 'Laptop and browser mockup illustrating a clean, responsive website built with navy and gold branding',
      am: 'ንጹህ እና ለሁሉም መሣሪያ የሚመች ድረ-ገጽን የሚያሳይ የላፕቶፕ እና ብራውዘር ሞክአፕ ምስል',
    },
  },
  {
    id: 'app-dev',
    key: 'app',
    image: '/services/mobile-apps.svg',
    alt: {
      en: 'Smartphone mockup illustrating a modern mobile app interface with cards, actions, and notifications',
      am: 'ዘመናዊ የሞባይል መተግበሪያ ገጽታን ከካርዶች እና ማሳወቂያዎች ጋር የሚያሳይ የስልክ ሞክአፕ ምስል',
    },
  },
  {
    id: 'gmb',
    key: 'gmb',
    image: '/services/google-business-profile.svg',
    alt: {
      en: 'Generic city map with a gold location pin and a sample local business listing card showing star ratings',
      am: 'የአካባቢ ካርታ፣ የአድራሻ ምልክት እና የደረጃ ኮከቦችን ያለው የቢዝነስ መገለጫ ካርድ የሚያሳይ ምስል',
    },
  },
  {
    id: 'seo',
    key: 'seo',
    image: '/services/local-seo.svg',
    alt: {
      en: 'Local search visibility dashboard showing rising rankings, a search bar, and a gold growth chart',
      am: 'እያደገ ያለ የአካባቢ ፍለጋ ደረጃን እና የዕድገት ግራፍን የሚያሳይ ዳሽቦርድ ምስል',
    },
  },
  {
    id: 'analytics',
    key: 'analytics',
    image: '/services/analytics-reporting.svg',
    alt: {
      en: 'Analytics and reporting dashboard illustration with KPI cards, trend line chart, and donut breakdown',
      am: 'የKPI ካርዶችን፣ የትንታኔ መስመር ግራፍን እና የሪፖርት ክፍፍልን የሚያሳይ ዳሽቦርድ ምስል',
    },
  },
  {
    id: 'support',
    key: 'support',
    image: '/services/maintenance-support.svg',
    alt: {
      en: 'Website maintenance and support illustration showing uptime monitoring, updates, and a protective shield',
      am: 'የድረ-ገጽ ጥገና፣ ዝማኔዎች፣ የሥራ ሰዓት ክትትል እና የደህንነት ጋሻን የሚያሳይ ምስል',
    },
  },
] as const;

function ServiceFeatures({ skey }: { skey: string }) {
  const t = useTranslations(`services.items.${skey}`);
  const features = t.raw('features') as string[];
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {features.map((feature, i) => (
        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Check size={18} color="var(--brand-primary)" strokeWidth={2.5} aria-hidden="true" style={{ flexShrink: 0 }} />
          <span style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '1rem' }}>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

function ServiceSection({ service, index }: { service: (typeof services)[number]; index: number }) {
  const t = useTranslations(`services.items.${service.key}`);
  const locale = useLocale();
  const isAm = locale === 'am';
  const isEven = index % 2 === 0;

  return (
    <section
      id={service.id}
      className={isEven ? 'section' : 'section section-soft'}
    >
      <div className="container-wide">
        <div className={`service-section-grid${isEven ? '' : ' is-reversed'}`}>
          {/* Content */}
          <ScrollReveal className="service-section-content">
            <div>
              <div className="icon-box" style={{ width: '58px', height: '58px', marginBottom: '1.25rem' }}>
                <ServiceIcon serviceId={service.id} size={26} />
              </div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '1rem' }}>
                {t('title')}
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '1.75rem' }}>
                {t('description')}
              </p>
              <ServiceFeatures skey={service.key} />
              <div style={{ marginTop: '2rem' }}>
                <Link href="/contact" className="btn btn-primary btn-pill" id={`${service.id}-cta`}>
                  <span>{isAm ? 'የዋጋ ዝርዝር ያግኙ' : 'Get a quote'}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Visual card */}
          <ScrollReveal delay={100} className="service-section-visual">
            <div className="service-visual-card service-illustration-card">
              <Image
                src={service.image}
                alt={isAm ? service.alt.am : service.alt.en}
                width={800}
                height={540}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 48vw, 600px"
                className="service-illustration-img"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <BreadcrumbJsonLd locale={locale} path="/services" name={locale === 'am' ? 'አገልግሎቶቻችን' : 'Services'} />
      <ServicesPageContent />
    </>
  );
}

function ServicesPageContent() {
  const t = useTranslations('services');
  const locale = useLocale();
  const isAm = locale === 'am';

  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Page header */}
        <PageHero
          badge={isAm ? 'አገልግሎቶቻችን' : 'Our Services'}
          title={t('title')}
          subtitle={t('subtitle')}
        />

        {/* Service sections */}
        {services.map((service, index) => (
          <ServiceSection key={service.id} service={service} index={index} />
        ))}

        {/* Bottom CTA */}
        <section className="section" style={{ padding: 'clamp(3rem, 5vw, 5rem) 0' }}>
          <div className="container-wide">
            <CtaBannerCard
              title={isAm ? 'የትኛው አገልግሎት እንደሚያስፈልግዎ እርግጠኛ አይደሉም?' : 'Not sure which service you need?'}
              subtitle={
                isAm
                  ? 'ስለ ቢዝነስዎ ይንገሩን — ትክክለኛውን መነሻ እናማክርዎታለን።'
                  : "Tell us about your business and we'll recommend the right starting point."
              }
              buttonLabel={isAm ? 'ያናግሩን' : 'Talk to us'}
              buttonId="services-bottom-cta"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
