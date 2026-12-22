/**
 * About / Team page.
 * Sections:
 *  1. Page hero
 *  2. Company story
 *  3. Mission statement
 *  4. Core values
 *  5. Founder cards with initials avatars
 */
import type { Metadata } from 'next';
import { useTranslations, useLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HeartHandshake, MessageSquareText, GraduationCap, Building2, Code2, Cpu, MapPin, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import CountUpNumber from '@/components/CountUpNumber';
import { localeAlternates, OG_IMAGE, siteName } from '@/lib/site';
import TeamAvatar from '@/components/TeamAvatar';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const seo = await getTranslations({ locale, namespace: 'seo' });
  const isAm = locale === 'am';
  const title = seo('aboutTitle');
  const description = seo('aboutDescription');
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
      url: `/${locale}/about`,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE],
    },
    alternates: localeAlternates('/about', locale),
  };
}

function TeamMemberCard({ index }: { index: number }) {
  const t = useTranslations('team');
  const member = t.raw(`members.${index}`) as {
    id: string;
    name: string;
    role: string;
    responsibility?: string;
  };

  return (
    <ScrollReveal delay={index * 50}>
      <div
        className="tech-card team-avatar-card"
        style={{
          padding: '2.25rem 1.75rem',
          textAlign: 'center',
          height: '100%',
          borderRadius: 'var(--radius-xl)',
        }}
      >
        <TeamAvatar
          id={member.id}
          name={member.name}
          size={88}
          fontSize="1.6rem"
          style={{
            margin: '0 auto 1.25rem',
            boxShadow: '0 8px 20px rgba(15, 45, 107, 0.2)',
          }}
        />

        <h3
          style={{
            fontSize: '1.05rem',
            fontWeight: '700',
            color: 'var(--text-primary)',
            marginBottom: member.responsibility ? '0.45rem' : '0',
            marginTop: '0.5rem',
          }}
        >
          {member.name}
        </h3>
        {member.responsibility && (
          <p
            style={{
              fontSize: '0.9rem',
              color: 'var(--brand-primary)',
              fontWeight: '600',
              margin: 0,
            }}
          >
            {member.responsibility}
          </p>
        )}
      </div>
    </ScrollReveal>
  );
}

function ValuesSection() {
  const t = useTranslations('about');
  const values = t.raw('values') as Array<{ title: string; description: string }>;
  const valueIcons = [HeartHandshake, MessageSquareText, GraduationCap, Building2];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginTop: '3rem' }}>
      {values.map((value, i) => {
        const Icon = valueIcons[i] || HeartHandshake;
        return (
          <ScrollReveal key={i} delay={i * 80}>
            <div
              className="tech-card"
              style={{
                padding: '2rem',
                height: '100%',
                borderRadius: 'var(--radius-xl)',
                textAlign: 'left',
              }}
            >
              <div className="icon-box" style={{ marginBottom: '1.15rem' }}>
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{value.title}</h3>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.65', margin: 0 }}>{value.description}</p>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}

function TeamSection() {
  const t = useTranslations('team');
  const locale = useLocale();
  const isAm = locale === 'am';

  return (
    <section id="team" className="section">
      <div className="container-wide">
        <ScrollReveal style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-badge">{isAm ? 'ቡድናችን' : 'The team'}</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            {t('title')}
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            {t('subtitle')}
          </p>

        </ScrollReveal>

        <div className="founder-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <TeamMemberCard key={i} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <BreadcrumbJsonLd locale={locale} path="/about" name={locale === 'am' ? 'ስለ እኛ' : 'About'} />
      <AboutPageContent />
    </>
  );
}

function AboutPageContent() {
  const t = useTranslations('about');
  const locale = useLocale();
  const isAm = locale === 'am';

  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Hero */}
        <PageHero
          badge={isAm ? 'ስለ እኛ' : 'About us'}
          title={t('title')}
          subtitle={t('subtitle')}
        />

        {/* Story section */}
        <section className="section">
          <div className="container-wide">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '4rem',
              alignItems: 'center',
            }}>
              <ScrollReveal>
                <span className="section-badge">{isAm ? 'ማን ነን' : 'Who we are'}</span>
                <h2 className="section-title" style={{ marginTop: '0.75rem' }}>{t('whoWeAre')}</h2>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-primary)', lineHeight: '1.75', fontWeight: '600', marginBottom: '1.25rem' }}>
                  {t('nameMeaning')}
                </p>
                {t('story').split('\n\n').map((para, i) => (
                  <p key={i} style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: '1.75', marginBottom: '1rem' }}>
                    {para}
                  </p>
                ))}
              </ScrollReveal>

              {/* Stats card */}
              <ScrollReveal delay={100}>
                <div
                  className="tech-card"
                  style={{
                    borderRadius: 'var(--radius-xl)',
                    padding: '2.25rem',
                  }}
                >
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--brand-primary)' }}>
                    {isAm ? 'በአሃዞች' : 'By the Numbers'}
                  </h3>
                  {[
                    { count: 4, label: isAm ? 'የሶፍትዌር ኢንጂነሪንግ' : 'Software Engineering', Icon: Code2 },
                    { count: 4, label: isAm ? 'የኮምፒውተር ሳይንስ' : 'Computer Science', Icon: Cpu },
                    { count: 8, label: isAm ? 'የቡድን አባላት' : 'Team Members', Icon: Users },
                    { text: isAm ? 'አዲስ አበባ' : 'Addis Ababa', label: isAm ? 'ዋና መሥሪያ ቤት' : 'HQ Location', Icon: MapPin },
                  ].map((stat, idx, arr) => {
                    const StatIcon = stat.Icon;
                    return (
                      <div
                        key={stat.label}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '1rem',
                          padding: '0.9rem 0',
                          borderBottom: idx < arr.length - 1 ? '1px solid var(--border-color)' : 'none',
                        }}
                      >
                        <div className="icon-box" style={{ width: '44px', height: '44px' }}>
                          <StatIcon size={20} aria-hidden="true" />
                        </div>
                        <div>
                          <span style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--brand-primary)' }}>
                            {typeof stat.count === 'number' ? <CountUpNumber value={stat.count} /> : stat.text}
                          </span>
                          <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginLeft: '0.55rem' }}>{stat.label}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Mission section */}
        <section className="section section-soft">
          <div className="container-wide" style={{ textAlign: 'center' }}>
            <ScrollReveal>
              <span className="section-badge">{isAm ? 'ተልዕኳችን' : 'Our mission'}</span>
              <h2 className="section-title" style={{ marginTop: '1rem' }}>
                {isAm ? 'የምንኖርበት ዓላማ' : 'Why we exist'}
              </h2>
              <blockquote style={{
                fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                fontStyle: 'italic',
                fontWeight: '500',
                color: 'var(--text-primary)',
                maxWidth: '720px',
                margin: '2rem auto',
                padding: '2rem',
                borderLeft: '4px solid var(--brand-primary)',
                background: 'var(--bg-card)',
                borderRadius: '0 1rem 1rem 0',
                textAlign: 'left',
              }}>
                &ldquo;{t('mission')}&rdquo;
              </blockquote>
            </ScrollReveal>
            <ValuesSection />
          </div>
        </section>

        {/* Team section */}
        <TeamSection />
      </main>
      <Footer />
    </>
  );
}
