/** Portfolio page with the team's supplied project descriptions. */
import type { Metadata } from 'next';
import { useTranslations, useLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import ProjectCard from '@/components/home/ProjectCard';
import { localeAlternates, OG_IMAGE, siteName } from '@/lib/site';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'portfolio' });
  const seo = await getTranslations({ locale, namespace: 'seo' });
  const isAm = locale === 'am';
  const title = t('title');
  const brandedTitle = `${title} | ${siteName(locale)}`;
  const description = seo('portfolioDescription');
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
      url: `/${locale}/portfolio`,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: brandedTitle,
      description,
      images: [OG_IMAGE],
    },
    alternates: localeAlternates('/portfolio', locale),
  };
}

const projectMarks = ['HB', 'SM'];
const projectScreenshots = ['/projects/hair-booking.jpg', '/projects/shine-system.jpg'];
const projectMobileScreenshots = ['/projects/hair-booking-phone.jpg', '/projects/shine-system-phone.jpg'];

export default async function PortfolioPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <BreadcrumbJsonLd locale={locale} path="/portfolio" name={locale === 'am' ? 'ሥራዎቻችን' : 'Portfolio'} />
      <PortfolioPageContent />
    </>
  );
}

function PortfolioPageContent() {
  const t = useTranslations('portfolio');
  const locale = useLocale();
  const isAm = locale === 'am';
  const projects = t.raw('projects') as Array<{
    title: string;
    category: string;
    description: string;
    tags: string[];
    liveUrl?: string;
  }>;

  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Hero header */}
        <PageHero
          badge={isAm ? 'ሥራዎቻችን' : 'Portfolio'}
          title={t('title')}
          subtitle={t('subtitle')}
        />

        {/* Portfolio grid */}
        <section className="section">
          <div className="container-wide">
            <h2 className="sr-only">{t('title')}</h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                gap: '2rem',
                alignItems: 'stretch',
              }}
            >
              {projects.map((project, index) => (
                <ScrollReveal key={project.title} delay={index * 60} style={{ height: '100%' }}>
                  <ProjectCard
                    title={project.title}
                    category={project.category}
                    desc={project.description}
                    tags={project.tags}
                    icon={projectMarks[index]}
                    desktopScreenshotSrc={projectScreenshots[index]}
                    mobileScreenshotSrc={projectMobileScreenshots[index]}
                    fitScreenshots={index === 1 ? 'contain' : 'cover'}
                    liveUrl={project.liveUrl}
                    liveLabel={isAm ? 'ፕሮጀክቱን ይመልከቱ' : 'View live project'}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-soft" style={{ padding: 'clamp(3rem, 6vw, 5rem) 0', textAlign: 'center' }}>
          <div className="container-wide">
            <ScrollReveal>
              <h2 className="section-title">{isAm ? 'አዲስ ፕሮጀክት በልብዎ አለ?' : 'Have a project in mind?'}</h2>
              <p className="section-subtitle" style={{ margin: '0 auto 2rem' }}>
                {isAm ? 'አብረን ምርጥ ነገር እንገንባ።' : "Let's build something great together."}
              </p>
              <Link href="/contact" className="btn btn-primary btn-pill" id="portfolio-cta">
                <span>{isAm ? 'ፕሮጀክትዎን ይጀምሩ' : 'Start your project'}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
