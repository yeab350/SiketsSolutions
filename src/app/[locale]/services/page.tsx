/**
 * Services page — Detailed breakdown of each service offering.
 * Each service gets its own full section with:
 *  - Icon and title
 *  - Description
 *  - Feature list with checkmarks
 *  - CTA to contact
 */
import type { Metadata } from 'next';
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
  { id: 'web-design', key: 'web' },
  { id: 'app-dev', key: 'app' },
  { id: 'gmb', key: 'gmb' },
  { id: 'seo', key: 'seo' },
  { id: 'analytics', key: 'analytics' },
  { id: 'support', key: 'support' },
];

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

function ServiceSection({ service, index }: { service: typeof services[0]; index: number }) {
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
            <div
              className="service-visual-card"
              style={{
                borderRadius: 'var(--radius-2xl)',
                padding: '3rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '280px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Brand grid pattern overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage:
                    'linear-gradient(to right, rgba(15, 45, 107, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 45, 107, 0.06) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'relative',
                  zIndex: 1,
                  width: '108px',
                  height: '108px',
                  borderRadius: '1.5rem',
                  background: 'var(--bg-gold-soft)',
                  border: '2px solid var(--border-highlight)',
                  color: 'var(--brand-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ServiceIcon serviceId={service.id} size={52} />
              </div>
              {/* Decorative brand rings */}
              <div style={{ position: 'absolute', width: '220px', height: '220px', borderRadius: '50%', border: '2px solid rgba(217, 119, 6, 0.18)', top: '-60px', right: '-60px' }} />
              <div style={{ position: 'absolute', width: '150px', height: '150px', borderRadius: '50%', border: '1.5px dashed rgba(15, 45, 107, 0.22)', bottom: '-40px', left: '-40px' }} />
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
