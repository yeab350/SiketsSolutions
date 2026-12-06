/**
 * Home page — Landing page with all major sections.
 * This is a Server Component that delegates interactive parts to Client Components.
 * Enhanced with full-width responsive architecture, edge-to-edge dual infinite marquees,
 * container-wide layouts (up to 1720px), and rich tech animations.
 */
import { useTranslations, useLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import { ArrowRight, Compass, PenTool, Code2, Rocket } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import HeroSection from '@/components/home/ClearHeroSection';
import ServiceCard from '@/components/home/ServiceCard';
import ProjectCard from '@/components/home/ProjectCard';
import { localeAlternates, siteName } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const seo = await getTranslations({ locale, namespace: 'seo' });
  const hero = await getTranslations({ locale, namespace: 'hero' });
  return {
    title: { absolute: seo('homeTitle') },
    description: hero('subtitle'),
    openGraph: {
      type: 'website',
      locale: locale === 'am' ? 'am_ET' : 'en_US',
      alternateLocale: locale === 'am' ? ['en_US'] : ['am_ET'],
      title: seo('homeTitle'),
      description: hero('subtitle'),
      siteName: siteName(locale),
      url: `/${locale}`,
    },
    alternates: localeAlternates('/', locale),
  };
}

export default function HomePage() {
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
  const howWeWorkIcons = [Compass, PenTool, Code2, Rocket];

  const portfolioItems = t.raw('portfolio.projects') as Array<{
    title: string;
    category: string;
    description: string;
    tags: string[];
    liveUrl?: string;
  }>;
  const teamMembers = t.raw('team.members') as Array<{ name: string; role: string }>;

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

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                gap: '2rem',
              }}
            >
              {serviceItems.map((card, i) => (
                <ScrollReveal key={card.id} delay={i * 70}>
                  <ServiceCard
                    id={card.id}
                    badge={t(`services.items.${card.key}.badge`)}
                    title={t(`services.items.${card.key}.title`)}
                    description={t(`services.items.${card.key}.description`)}
                    features={t.raw(`services.items.${card.key}.features`) as string[]}
                    href={`/services#${card.id}`}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            HOW WE WORK (4-Step Agency Process)
        ================================================================ */}
        <section id="how-we-work" className="section" style={{ background: 'var(--bg-secondary)' }}>
          <div className="container-wide">
            <ScrollReveal style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <span className="section-badge">{t('howWeWork.badge')}</span>
              <h2 className="section-title">{t('howWeWork.title')}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto' }}>
                {t('howWeWork.subtitle')}
              </p>
            </ScrollReveal>

            <div className="steps-grid-connected">
              {howWeWorkSteps.map((step, i) => {
                const Icon = howWeWorkIcons[i] || Compass;
                return (
                  <ScrollReveal key={step.title} delay={i * 75} style={{ position: 'relative', zIndex: 1 }}>
                    <div
                      className="tech-card"
                      style={{
                        padding: '1.85rem',
                        height: '100%',
                        borderRadius: 'var(--radius-xl)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div className="icon-box">
                          <Icon size={22} aria-hidden="true" />
                        </div>
                        <span
                          style={{
                            fontSize: '0.8rem',
                            fontWeight: 800,
                            color: 'var(--brand-primary)',
                            letterSpacing: '0.08em',
                          }}
                        >
                          0{i + 1}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                        {step.title}
                      </h3>
                      <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                        {step.description}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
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
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                      gap: '0.75rem',
                      maxWidth: '480px',
                      margin: '0 auto',
                    }}
                  >
                    {teamMembers.map((member) => {
                      const initials = member.name.split(/\s+/).map((part) => part[0]).join('').toUpperCase();
                      return (
                        <div key={member.name} style={{ textAlign: 'center' }}>
                          <div
                            aria-hidden="true"
                            style={{
                              width: '64px',
                              height: '64px',
                              aspectRatio: '1',
                              borderRadius: '50%',
                              background: 'linear-gradient(145deg, #0F2D6B, #173D80)',
                              border: '2px solid #D97706',
                              color: '#FBBF24',
                              display: 'grid',
                              placeItems: 'center',
                              fontWeight: 800,
                              margin: '0 auto 0.5rem',
                            }}
                          >
                            {initials}
                          </div>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-primary)', fontWeight: 700, display: 'block' }}>
                            {member.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      {isAm
                        ? '4 የሶፍትዌር ኢንጂነሪንግ · 4 የኮምፒውተር ሳይንስ'
                        : '4 Software Engineering · 4 Computer Science'}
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
              <div
                style={{
                  background: 'linear-gradient(135deg, #071428 0%, #0F2D6B 65%, #1A3F86 100%)',
                  border: '1px solid rgba(251, 191, 36, 0.3)',
                  borderRadius: 'var(--radius-2xl)',
                  padding: 'clamp(2.5rem, 5vw, 4.5rem)',
                  textAlign: 'center',
                  boxShadow: '0 20px 50px -10px rgba(7, 20, 40, 0.35)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Decorative navy curve & gold swoosh */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 320"
                  fill="none"
                  preserveAspectRatio="none"
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: 'clamp(160px, 32vw, 360px)',
                    height: '100%',
                    pointerEvents: 'none',
                    opacity: 0.9,
                  }}
                >
                  <path d="M400 0 C310 75 265 170 120 320 L400 320 Z" fill="#14336B" />
                  <path d="M400 175 C325 195 270 245 230 320 L400 320 Z" fill="#D97706" opacity="0.85" />
                  <path d="M400 14 C305 100 235 195 135 320" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
                </svg>

                <div style={{ position: 'relative', zIndex: 1 }}>
                  <h2
                    style={{
                      fontSize: 'clamp(2rem, 4.5vw, 3rem)',
                      fontWeight: '900',
                      color: '#ffffff',
                      marginBottom: '1rem',
                      letterSpacing: '-0.025em',
                    }}
                  >
                    {t('cta.title')}
                  </h2>
                  <p
                    style={{
                      fontSize: '1.15rem',
                      color: '#E2E8F0',
                      maxWidth: '640px',
                      margin: '0 auto 2.25rem',
                      lineHeight: '1.7',
                    }}
                  >
                    {t('cta.subtitle')}
                  </p>
                  <Link
                    href="/contact"
                    className="btn btn-primary btn-pill"
                    id="cta-banner-btn"
                    style={{
                      fontSize: '1.05rem',
                      padding: '0.95rem 2.5rem',
                    }}
                  >
                    <span>{t('cta.button')}</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
