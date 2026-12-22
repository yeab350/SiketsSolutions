'use client';

import { useEffect, useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ArrowRight, MapPin, Globe, Smartphone, BarChart3, ChevronDown } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import DeviceMockup from './DeviceMockup';

interface HeroSectionProps {
  tagline?: string;
  subtitle?: string;
  cta1?: string;
  cta2?: string;
}

export default function ClearHeroSection({ subtitle }: HeroSectionProps) {
  const locale = useLocale();
  const isAm = locale === 'am';
  const t = useTranslations('hero');
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const sectionRef = useRef<HTMLElement>(null);
  const swooshRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  // Desktop-only subtle mouse parallax on the gold circle and navy curve (max 12px)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    let rafId = 0;
    const moveTransition = 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)';
    const leaveTransition = 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)';

    const handleMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (swooshRef.current) {
          swooshRef.current.style.transition = moveTransition;
          swooshRef.current.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
        }
        if (circleRef.current) {
          circleRef.current.style.transition = moveTransition;
          circleRef.current.style.transform = `translate3d(${(nx * -12).toFixed(1)}px, ${(ny * -10).toFixed(1)}px, 0)`;
        }
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(rafId);
      if (swooshRef.current) {
        swooshRef.current.style.transition = leaveTransition;
        swooshRef.current.style.transform = 'translate3d(0, 0, 0)';
      }
      if (circleRef.current) {
        circleRef.current.style.transition = leaveTransition;
        circleRef.current.style.transform = 'translate3d(0, 0, 0)';
      }
    };

    section.addEventListener('mousemove', handleMove, { passive: true });
    section.addEventListener('mouseleave', handleLeave);
    return () => {
      cancelAnimationFrame(rafId);
      section.removeEventListener('mousemove', handleMove);
      section.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  const serviceStrip = [
    { href: '/services#web-design', label: t('strip.web'), Icon: Globe },
    { href: '/services#app-dev', label: t('strip.mobile'), Icon: Smartphone },
    { href: '/services#gmb', label: t('strip.gmb'), Icon: MapPin },
    { href: '/services#seo', label: t('strip.seo'), Icon: BarChart3 },
  ];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="hero-gradient"
      style={{
        minHeight: 'calc(100svh - 76px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(1.25rem, 3.5vh, 2.75rem) 0 clamp(1rem, 2vh, 1.5rem)',
        overflow: 'hidden',
        position: 'relative',
      }}
      aria-label={isAm ? 'ዋና ክፍል' : 'Introduction'}
    >
      {/* Decorative right-edge sweeping navy curve + tapered gold swoosh */}
      <div
        ref={swooshRef}
        aria-hidden="true"
        className="hero-decorative-swoosh"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 'clamp(280px, 31vw, 520px)',
          height: '96%',
          pointerEvents: 'none',
          zIndex: 0,
          transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
          maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
        }}
      >
        <svg
          viewBox="0 0 460 620"
          fill="none"
          preserveAspectRatio="none"
          style={{ width: '100%', height: '100%', display: 'block' }}
        >
          <path
            d="M460 0 C375 110 315 245 145 450 C92 515 62 560 90 580 C118 600 185 570 250 555 L460 565 Z"
            fill={isDark ? '#14336B' : '#0F2D6B'}
          />
          <path
            d="M460 275 C372 300 288 370 222 490 C205 522 214 550 245 552 L460 556 Z"
            fill={isDark ? '#D97706' : '#F59E0B'}
            opacity={isDark ? 0.85 : 0.94}
          />
          <path
            d="M452 16 C355 145 275 295 142 528"
            stroke="#FBBF24"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Seamless bottom fade into the next section's background (--bg-primary) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '130px',
          background: 'linear-gradient(to bottom, transparent 0%, var(--bg-primary) 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Vertically Centered Main Content — CSS-only entrance so LCP is not delayed */}
      <div
        className="container-wide"
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
          paddingTop: 'clamp(0.25rem, 1.5vh, 1.25rem)',
          paddingBottom: 'clamp(1rem, 2.5vh, 2rem)',
        }}
      >
        <div className="hero-split-grid">
          {/* Left Column: Location Pill, Headline, Paragraph, Two Pill Buttons */}
          <div>
            <div className="hero-anim-1" style={{ marginBottom: '0.9rem' }}>
              <span className="pill-location">
                <MapPin size={15} color="var(--brand-primary)" aria-hidden="true" />
                <span>{t('location')}</span>
              </span>
            </div>

            <h1
              className="hero-anim-2"
              style={{
                fontSize: 'clamp(2.25rem, 4.3vw, 3.85rem)',
                fontWeight: 800,
                color: 'var(--text-primary)',
                lineHeight: 1.08,
                letterSpacing: '-0.025em',
                margin: '0 0 1rem',
                maxWidth: '560px',
              }}
            >
              {t('headlinePrefix')}{' '}
              <span className="hero-highlight-word">
                {t('headlineHighlight')}
              </span>
            </h1>

            <p
              className="hero-anim-3"
              style={{
                fontSize: 'clamp(1rem, 1.22vw, 1.08rem)',
                color: 'var(--text-secondary)',
                lineHeight: 1.65,
                maxWidth: '510px',
                marginBottom: '1.65rem',
              }}
            >
              {subtitle ?? t('subtitle')}
            </p>

            <div className="hero-anim-4" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <Link href="/contact" className="btn btn-primary btn-pill" id="hero-cta-get-started">
                <span>{t('cta1')}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/services" className="btn btn-outline btn-pill" id="hero-cta-learn-more">
                {t('cta2')}
              </Link>
            </div>
          </div>

          {/* Right Column: Soft Gold Circle + Larger 3D DeviceMockup */}
          <div
            className="hero-anim-5"
            style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            {/* Soft Gold Circle Behind Laptop */}
            <div
              ref={circleRef}
              aria-hidden="true"
              style={{
                position: 'absolute',
                width: 'clamp(240px, 32vw, 390px)',
                height: 'clamp(240px, 32vw, 390px)',
                borderRadius: '50%',
                background: isDark
                  ? 'radial-gradient(circle, rgba(251, 191, 36, 0.2) 0%, rgba(251, 191, 36, 0.04) 70%)'
                  : 'radial-gradient(circle, rgba(245, 158, 11, 0.24) 0%, rgba(251, 191, 36, 0.06) 70%)',
                top: '0%',
                left: '2%',
                pointerEvents: 'none',
                transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                zIndex: 0,
              }}
            />

            <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
              <DeviceMockup
                headline={t('mockupHeadline')}
                subtext={t('mockupSubtext')}
                ctaLabel={t('mockupCta')}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Pinned Floating Service Row + Subtle Scroll Cue */}
      <div className="container-wide" style={{ position: 'relative', zIndex: 10 }}>
        <div className="hero-service-strip hero-anim-6">
          {serviceStrip.map(({ href, label, Icon }) => (
            <Link key={href} href={href} className="hero-service-item">
              <Icon
                size={20}
                color="var(--brand-primary)"
                strokeWidth={2}
                aria-hidden="true"
                className="hero-service-icon"
                style={{ flexShrink: 0 }}
              />
              <span>{label}</span>
            </Link>
          ))}
        </div>

        {/* Subtle animated scroll cue */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '0.7rem' }}>
          <a
            href="#services-overview"
            aria-label={isAm ? 'ወደ ታች ይሸብልሉ' : 'Scroll to services'}
            className="scroll-cue"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '28px',
              height: '28px',
              borderRadius: '9999px',
              color: 'var(--text-muted)',
            }}
          >
            <ChevronDown size={19} aria-hidden="true" />
          </a>
        </div>
      </div>

      <style>{`
        .hero-split-grid {
          width: 100%;
          display: grid;
          grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.15fr);
          gap: clamp(1.5rem, 3.5vw, 3rem);
          align-items: center;
        }
        @media (max-width: 960px) {
          .hero-split-grid {
            grid-template-columns: 1fr;
            gap: 2.25rem;
          }
        }
        @media (max-width: 767px) {
          .hero-decorative-swoosh {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
