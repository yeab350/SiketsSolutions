'use client';

import { m } from 'framer-motion';
import { useTheme } from './ThemeProvider';

interface PageHeroProps {
  badge: string;
  title: string;
  subtitle: string;
}

/** Splits the last word of a title so it renders in the brand gold accent color. */
function renderHeadlineWithGoldWord(title: string) {
  const parts = title.trim().split(/\s+/);
  if (parts.length <= 1) {
    return <span style={{ color: 'var(--hero-gold-word)' }}>{title}</span>;
  }
  const last = parts.pop();
  return (
    <>
      {parts.join(' ')}{' '}
      <span style={{ color: 'var(--hero-gold-word)' }}>{last}</span>
    </>
  );
}

export default function PageHero({ badge, title, subtitle }: PageHeroProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section
      className="hero-gradient"
      style={{
        padding: 'clamp(3.25rem, 6vw, 4.75rem) 0 clamp(3rem, 5vw, 4.25rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative soft gold circle on right */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: 'clamp(2%, 8vw, 12%)',
          top: '12%',
          width: 'clamp(160px, 22vw, 260px)',
          height: 'clamp(160px, 22vw, 260px)',
          borderRadius: '50%',
          background: isDark
            ? 'radial-gradient(circle, rgba(251, 191, 36, 0.16) 0%, transparent 72%)'
            : 'radial-gradient(circle, rgba(245, 158, 11, 0.22) 0%, transparent 72%)',
          pointerEvents: 'none',
          zIndex: 0,
          maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
        }}
      />

      {/* Decorative navy curve & gold swoosh on right edge (fades smoothly before section bottom) */}
      <div
        aria-hidden="true"
        className="hero-decorative-swoosh"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 'clamp(180px, 28vw, 380px)',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
          maskImage: 'linear-gradient(to bottom, black 42%, transparent 96%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 42%, transparent 96%)',
        }}
      >
        <svg
          viewBox="0 0 400 360"
          fill="none"
          preserveAspectRatio="none"
          style={{ width: '100%', height: '100%', display: 'block' }}
        >
          <path
            d="M400 0 C310 75 265 170 120 360 L400 360 Z"
            fill={isDark ? '#14336B' : '#0F2D6B'}
          />
          <path
            d="M400 170 C315 190 250 245 205 360 L400 360 Z"
            fill={isDark ? '#D97706' : '#F59E0B'}
            opacity={isDark ? 0.85 : 0.92}
          />
          <path
            d="M400 12 C305 100 235 205 130 360"
            stroke="#FBBF24"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Seamless bottom fade into the page background */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '64px',
          background: 'linear-gradient(to bottom, transparent 0%, var(--bg-primary) 100%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: 'easeOut' }}
          style={{ marginBottom: '1rem' }}
        >
          <span className="pill-location">{badge}</span>
        </m.div>

        <m.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: 'easeOut' }}
          style={{
            fontSize: 'clamp(2.1rem, 4.5vw, 3.35rem)',
            fontWeight: 800,
            color: 'var(--text-primary)',
            lineHeight: 1.12,
            letterSpacing: '-0.025em',
            margin: '0 0 0.9rem',
            maxWidth: '680px',
          }}
        >
          {renderHeadlineWithGoldWord(title)}
        </m.h1>

        <m.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: 'easeOut' }}
          style={{
            fontSize: 'clamp(1rem, 1.4vw, 1.12rem)',
            color: 'var(--text-secondary)',
            lineHeight: 1.65,
            maxWidth: '600px',
            margin: 0,
          }}
        >
          {subtitle}
        </m.p>
      </div>
    </section>
  );
}
