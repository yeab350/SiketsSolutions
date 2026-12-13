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
import { ServiceIcon } from '@/components/ServiceIcon';
import { localeAlternates, siteName } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'services' });
  const seo = await getTranslations({ locale, namespace: 'seo' });
  return {
    title: t('title'),
    description: seo('servicesDescription'),
    openGraph: {
      type: 'website',
      locale: locale === 'am' ? 'am_ET' : 'en_US',
      alternateLocale: locale === 'am' ? ['en_US'] : ['am_ET'],
      title: `${t('title')} | ${siteName(locale)}`,
      description: seo('servicesDescription'),
      siteName: siteName(locale),
      url: `/${locale}/services`,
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
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3rem',
          alignItems: 'center',
        }}>
          {/* Content */}
          <ScrollReveal style={{ order: isEven ? 1 : 2 }}>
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
          <ScrollReveal delay={100} style={{ order: isEven ? 2 : 1 }}>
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
  return <ServicesPageContent />;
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
            <div
              style={{
                background: 'linear-gradient(135deg, #071428 0%, #0F2D6B 70%, #1A3F86 100%)',
                border: '1px solid rgba(251, 191, 36, 0.3)',
                borderRadius: 'var(--radius-2xl)',
                padding: 'clamp(2.5rem, 5vw, 4.25rem)',
                textAlign: 'center',
                boxShadow: '0 20px 50px -10px rgba(7, 20, 40, 0.35)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 400 280"
                fill="none"
                preserveAspectRatio="none"
                style={{ position: 'absolute', top: 0, right: 0, width: 'clamp(160px, 30vw, 340px)', height: '100%', pointerEvents: 'none', opacity: 0.9 }}
              >
                <path d="M400 0 C310 65 265 150 120 280 L400 280 Z" fill="#14336B" />
                <path d="M400 155 C325 175 270 220 230 280 L400 280 Z" fill="#D97706" opacity="0.85" />
                <path d="M400 12 C305 90 235 175 135 280" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: '800', color: '#ffffff', marginBottom: '1rem' }}>
                  {isAm ? 'የትኛው አገልግሎት እንደሚያስፈልግዎ እርግጠኛ አይደሉም?' : 'Not sure which service you need?'}
                </h2>
                <p style={{ color: '#E2E8F0', fontSize: '1.05rem', marginBottom: '2rem' }}>
                  {isAm
                    ? 'ስለ ቢዝነስዎ ይንገሩን — ትክክለኛውን መነሻ እናማክርዎታለን።'
                    : "Tell us about your business and we'll recommend the right starting point."}
                </p>
                <Link
                  href="/contact"
                  className="btn btn-primary btn-pill"
                  id="services-bottom-cta"
                  style={{ padding: '0.9rem 2.2rem' }}
                >
                  <span>{isAm ? 'ያናግሩን' : 'Talk to us'}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
