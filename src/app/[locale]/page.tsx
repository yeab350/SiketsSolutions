/**
 * Home page — Landing page with all major sections.
 * This is a Server Component that delegates interactive parts to Client Components.
 * Enhanced with full-width responsive architecture, edge-to-edge dual infinite marquees,
 * container-wide layouts (up to 1720px), and rich tech animations.
 */
import { useTranslations, useLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { Stagger, StaggerItem, CountUp } from '@/components/motion';
import HeroSection from '@/components/home/ClearHeroSection';
import ServiceCard from '@/components/home/ServiceCard';
import ProjectCard from '@/components/home/ProjectCard';
import HowWeWorkGrid from '@/components/home/HowWeWorkGrid';
import CtaBannerCard from '@/components/home/CtaBannerCard';
import {
  GOOGLE_BUSINESS_PROFILE_URL,
  localeAlternates,
  OG_IMAGE,
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONES,
  SITE_URL,
  SOCIAL_LINKS,
  siteName,
} from '@/lib/site';
import TeamAvatar from '@/components/TeamAvatar';

type Props = { params: Promise<{ locale: string }> };

function homeJsonLd(locale: string) {
  const isAm = locale === 'am';
  const baseUrl = SITE_URL || 'https://siketsolutions.com';
  const logoUrl = `${baseUrl}/brand/logo-square.png`;
  const sameAs = [
    ...SOCIAL_LINKS.map((item) => item.href),
    ...(GOOGLE_BUSINESS_PROFILE_URL ? [GOOGLE_BUSINESS_PROFILE_URL] : []),
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        name: SITE_NAME.en,
        alternateName: ['Siket Solutions Addis Ababa', SITE_NAME.am],
        url: `${baseUrl}/`,
        inLanguage: ['en', 'am'],
        publisher: {
          '@id': `${baseUrl}/#organization`,
        },
      },
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${baseUrl}/#organization`,
        name: SITE_NAME.en,
        alternateName: ['Siket Solutions Addis Ababa', SITE_NAME.am],
        url: `${baseUrl}/`,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
          width: 512,
          height: 512,
        },
        image: logoUrl,
        description: isAm
          ? 'ስኬት ሶሉሽንስ በአዲስ አበባ ድረ-ገጽ ዲዛይን፣ ድር እና ሞባይል አፕ፣ Google Business Profile አስተዳደር፣ አካባቢያዊ SEO እና ትንታኔ የሚያቀርብ ቡድን ነው።'
          : 'Siket Solutions is an Addis Ababa studio for website design, web and mobile apps, Google Business Profile management, local SEO and analytics.',
        email: SITE_EMAIL,
        telephone: SITE_PHONES.map((phone) => phone.href),
        address: {
          '@type': 'PostalAddress',
          addressLocality: isAm ? 'አዲስ አበባ' : 'Addis Ababa',
          addressCountry: 'ET',
        },
        areaServed: {
          '@type': 'Country',
          name: 'Ethiopia',
        },
        availableLanguage: ['English', 'Amharic'],
        sameAs,
      },
    ],
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const seo = await getTranslations({ locale, namespace: 'seo' });
  const title = seo('homeTitle');
  const description = seo('homeDescription');
  return {
    title: { absolute: title },
    description,
    openGraph: {
      type: 'website',
      locale: locale === 'am' ? 'am_ET' : 'en_US',
      alternateLocale: locale === 'am' ? ['en_US'] : ['am_ET'],
      title,
      description,
      siteName: siteName(locale),
      url: `/${locale}`,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE],
    },
    alternates: localeAlternates('/', locale),
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd(locale)) }}
      />
      <HomePageContent />
    </>
  );
}

function HomePageContent() {
  const t = useTranslations();
  const locale = useLocale();
  const isAm = locale === 'am';

  const serviceItems = [
    { id: 'web-design', key: 'web' },
    { id: 'app-dev', key: 'app' },
    { id: 'gmb', key: 'gmb' },
    { id: 'seo', key: 'seo' },
    { id: 'analytics', key: 'analytics' },
    { id: 'support', key: 'support' },
  ];

  const howWeWorkSteps = t.raw('howWeWork.steps') as Array<{
    title: string;
    description: string;
  }>;

  const portfolioItems = t.raw('portfolio.projects') as Array<{
    title: string;
    category: string;
    description: string;
    tags: string[];
    liveUrl?: string;
  }>;
  const teamMembers = t.raw('team.members') as Array<{ id: string; name: string; role: string }>;

  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* ================================================================
            HERO SECTION (Full-Width with Cyber Grid, Scanner & Terminal)
        ================================================================ */}
        <HeroSection
          tagline={t('hero.tagline')}
          subtitle={t('hero.subtitle')}
          cta1={t('hero.cta1')}
          cta2={t('hero.cta2')}
        />

        {/* ================================================================
            SERVICES OVERVIEW (Full Width Container-Wide)
        ================================================================ */}
        <section id="services-overview" className="section">
          <div className="container-wide">
            <ScrollReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span className="section-badge">{isAm ? 'የምናቀርባቸው አገልግሎቶች' : 'What we do'}</span>
              <h2 className="section-title">{t('services.title')}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {t('services.subtitle')}
              </p>
            </ScrollReveal>

            <Stagger className="services-grid" staggerDelay={0.08}>
              {serviceItems.map((card) => (
                <StaggerItem key={card.id} style={{ height: '100%' }}>
                  <ServiceCard
                    id={card.id}
                    badge={t(`services.items.${card.key}.badge`)}
                    title={t(`services.items.${card.key}.title`)}
                    description={t(`services.items.${card.key}.description`)}
                    features={t.raw(`services.items.${card.key}.features`) as string[]}
                    href={`/services#${card.id}`}
                  />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* ================================================================
            HOW WE WORK (4-Step Agency Process)
        ================================================================ */}
        <section id="how-we-work" className="section section-soft">
          <div className="container-wide">
            <ScrollReveal style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <span className="section-badge">{t('howWeWork.badge')}</span>
              <h2 className="section-title">{t('howWeWork.title')}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {t('howWeWork.subtitle')}
              </p>
            </ScrollReveal>

            <HowWeWorkGrid steps={howWeWorkSteps} />
          </div>
        </section>

        {/* ================================================================
            FEATURED PROJECTS (Full Width Container-Wide)
        ================================================================ */}
        <section id="featured-projects" className="section">
          <div className="container-wide">
            <ScrollReveal style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span className="section-badge">{isAm ? 'የሠራናቸው ሥራዎች' : 'Our work'}</span>
              <h2 className="section-title">{t('portfolio.title')}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {t('portfolio.subtitle')}
              </p>
            </ScrollReveal>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                gap: '2rem',
                alignItems: 'stretch',
                marginBottom: '3.5rem',
              }}
            >
              {portfolioItems.map((project, i) => (
                <ScrollReveal key={project.title} delay={i * 80} style={{ height: '100%' }}>
                  <ProjectCard
                    title={project.title}
                    category={project.category}
                    desc={project.description}
                    tags={project.tags}
                    icon={i === 0 ? 'HB' : 'SM'}
                    desktopScreenshotSrc={i === 0 ? '/projects/hair-booking.jpg' : '/projects/shine-system.jpg'}
                    mobileScreenshotSrc={i === 0 ? '/projects/hair-booking-phone.jpg' : '/projects/shine-system-phone.jpg'}
                    fitScreenshots={i === 1 ? 'contain' : 'cover'}
                    liveUrl={project.liveUrl}
                    liveLabel={isAm ? 'ፕሮጀክቱን ይመልከቱ' : 'View live project'}
                  />
                </ScrollReveal>
              ))}
            </div>

            <div style={{ textAlign: 'center' }}>
              <Link
                href="/portfolio"
                className="btn btn-navy btn-pill"
                id="view-all-projects"
                style={{
                  fontSize: '1rem',
                  padding: '0.95rem 2.25rem',
                }}
              >
                <span>{t('portfolio.viewAll')}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ================================================================
            TEAM TEASER (8 Founders in Full Width Layout)
        ================================================================ */}
        <section id="team-teaser" className="section">
          <div className="container-wide">
            <ScrollReveal>
              <div
                className="team-spotlight-card"
                style={{
                  borderRadius: 'var(--radius-2xl)',
                  padding: 'clamp(2.5rem, 5vw, 4.5rem)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
                  gap: 'clamp(2.5rem, 4vw, 4rem)',
                  alignItems: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Cyber mesh background */}
                <div className="tech-grid-pattern" />

                <div style={{ position: 'relative', zIndex: 1 }}>
                  <h2
                    style={{
                      fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                      fontWeight: '800',
                      color: 'var(--text-primary)',
                      margin: '0.75rem 0 1.25rem',
                      lineHeight: '1.2',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {t('team.title')}
                  </h2>
                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      lineHeight: '1.8',
                      marginBottom: '2.5rem',
                      fontSize: '1.05rem',
                      maxWidth: '600px',
                    }}
                  >
                    {t('team.subtitle')}
                  </p>
                  <Link
                    href="/about"
                    className="btn btn-primary btn-pill"
                    id="meet-team-cta"
                    style={{ padding: '0.85rem 2rem', fontSize: '0.98rem' }}
                  >
                    <span>{isAm ? 'ቡድናችንን ይወቁ' : 'Meet the team'}</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>

                {/* Founder initials grid */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <Stagger
                    staggerDelay={0.05}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                      gap: '0.75rem',
                      maxWidth: '480px',
                      margin: '0 auto',
                    }}
                  >
                    {teamMembers.map((member) => (
                      <StaggerItem key={member.id} className="team-avatar-card" style={{ textAlign: 'center' }}>
                        <TeamAvatar
                          id={member.id}
                          name={member.name}
                          size={64}
                          style={{ margin: '0 auto 0.5rem' }}
                        />
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-primary)', fontWeight: 700, display: 'block' }}>
                          {member.name}
                        </span>
                      </StaggerItem>
                    ))}
                  </Stagger>
                  <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      {isAm ? (
                        <>
                          <CountUp value={4} /> የሶፍትዌር ኢንጂነሪንግ · <CountUp value={4} /> የኮምፒውተር ሳይንስ
                        </>
                      ) : (
                        <>
                          <CountUp value={4} /> Software Engineering · <CountUp value={4} /> Computer Science
                        </>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ================================================================
            CONTACT CTA BANNER (Navy & Gold Palette)
        ================================================================ */}
        <section id="cta-banner" className="section" style={{ padding: 'clamp(3rem, 5vw, 5rem) 0' }}>
          <div className="container-wide">
            <ScrollReveal>
              <CtaBannerCard
                title={t('cta.title')}
                subtitle={t('cta.subtitle')}
                buttonLabel={t('cta.button')}
                buttonId="cta-banner-btn"
              />
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
